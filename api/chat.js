import fs from "fs";
import path from "path";
import { TfidfVectorizer, cosineSimilarity } from "vector-sim"; // pseudo library, you can replace with actual

let chunks = [];

// Load Markdown files once at startup
const loadDocs = () => {
  if (chunks.length > 0) return chunks;

  const docsDir = path.join(process.cwd(), "docs");
  const walkDir = (dir) => {
    const files = fs.readdirSync(dir);
    files.forEach((file) => {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        walkDir(fullPath);
      } else if (file.endsWith(".md")) {
        const text = fs.readFileSync(fullPath, "utf-8");
        text.split("\n\n").forEach((para) => {
          if (para.trim().length > 50) chunks.push(para.trim());
        });
      }
    });
  };
  walkDir(docsDir);
  return chunks;
};

const retriever = () => {
  const texts = loadDocs();
  const vectorizer = new TfidfVectorizer();
  const vectorMatrix = vectorizer.fitTransform(texts);
  return { texts, vectorizer, vectorMatrix };
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "No message provided" });

  const { texts, vectorizer, vectorMatrix } = retriever();
  const queryVec = vectorizer.transform([message]);
  const scores = cosineSimilarity(queryVec, vectorMatrix);
  const topIndex = scores[0].indexOf(Math.max(...scores[0]));

  res.status(200).json({ reply: texts[topIndex] || "Sorry, no answer found." });
}
