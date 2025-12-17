import os

def load_docs(folder_path="../docusaurus_textbook/docs"):
    chunks = []
    for root, dirs, files in os.walk(folder_path):
        for file in files:
            if file.endswith(".md"):
                path = os.path.join(root, file)
                with open(path, "r", encoding="utf-8") as f:
                    text = f.read()
                    # Optional: split into smaller chunks if file is big
                    paragraphs = text.split("\n\n")  # double newline as chunk
                    for para in paragraphs:
                        if len(para.strip()) > 50:  # ignore very short
                            chunks.append({"id": len(chunks)+1, "text": para.strip()})
    return chunks

# Usage
if __name__ == "__main__":
    all_chunks = load_docs()
    print(f"Loaded {len(all_chunks)} chunks")
