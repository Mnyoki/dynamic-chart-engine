import yfinance as yf
import asyncio

BASE_CACHE = {}

def load_base(interval):
    df = yf.download(
        "GC=F",  # Gold Futures
        period="max",
        interval=interval,
        progress=False,
    )
    
    if hasattr(df.columns, "levels"):
        df.columns = df.columns.get_level_values(0)
        
    df.reset_index(inplace=True)
    
    time_col = "Datetime" if "Datetime" in df else "Date"
    df["time"] = df[time_col].astype(int) // 10**9  # Convert to UNIX timestamp
    
    BASE_CACHE[interval] = df
    
    
async def get_window(start, size, interval):
    loop = asyncio.get_event_loop()
    
    def run():
        if interval not in BASE_CACHE:
            load_base(interval)
        
        df = BASE_CACHE[interval]
        
        sliced = df.iloc[start:start+size]
        
        return sliced[["time", "Open", "High", "Low", "Close"]].to_dict(orient="records")
    
    return await loop.run_in_executor(None, run)
