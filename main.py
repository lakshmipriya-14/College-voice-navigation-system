from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
import sqlite3

app = FastAPI()

# Allow cross-origin requests from the HTML frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize SQLite database in memory for rapid prototyping
conn = sqlite3.connect(":memory:", check_same_thread=False)
cursor = conn.cursor()
cursor.execute("CREATE TABLE locations (id INTEGER PRIMARY KEY, title TEXT, content TEXT)")

# Load scraped data
try:
    with open("scraped_data.json") as f:
        data = json.load(f)
        for item in data:
            cursor.execute("INSERT INTO locations (title, content) VALUES (?, ?)", (item['title'], item['content']))
    conn.commit()
except FileNotFoundError:
    pass

@app.get("/query")
def search_location(q: str):
    # Perform a basic SQL keyword query
    cursor.execute("SELECT title, content FROM locations WHERE content LIKE ? LIMIT 1", (f"%{q}%",))
    result = cursor.fetchone()
    
    if result:
        return {"response": f"Found information under {result[0]}: {result[1][:200]}..."}
    return {"response": f"Sorry, I couldn't find specific details regarding '{q}' on the website."}