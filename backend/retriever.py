from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from data_loader import load_docs

class Retriever:
    def __init__(self):
        self.chunks = load_docs()  # Automatically load all docs
        self.texts = [c["text"] for c in self.chunks]
        self.vectorizer = TfidfVectorizer()
        self.vector_matrix = self.vectorizer.fit_transform(self.texts)

    def retrieve(self, query, top_k=1):
        query_vec = self.vectorizer.transform([query])
        scores = cosine_similarity(query_vec, self.vector_matrix)
        top_indices = scores[0].argsort()[-top_k:][::-1]
        return [self.chunks[i]["text"] for i in top_indices]
