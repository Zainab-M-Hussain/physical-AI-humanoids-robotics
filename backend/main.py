from fastapi import FastAPI
from pydantic import BaseModel
from retriever import Retriever
from fastapi.middleware.cors import CORSMiddleware
from data_loader import load_docs

data = load_docs()  # ye return karega list ya dict jo textbook me hai
app = FastAPI()
retriever = Retriever()
class Retriever:
    def __init__(self):
        self.chunks = []

    def add_data(self, data):
        # data = list of paragraphs
        self.chunks.extend(data)


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"]
)

class Query(BaseModel):
    message: str

@app.post("/chat")
def chat(query: Query):
    relevant = retriever.retrieve(query.message, top_k=1)[0]
    reply = f"🤖 According to the textbook: {relevant}"
    return {"reply": reply}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
