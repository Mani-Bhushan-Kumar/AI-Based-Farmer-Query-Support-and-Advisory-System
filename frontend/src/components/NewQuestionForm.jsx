import { useState } from "react";

export default function NewQuestionForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Pest Control");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title && content && author) {
      onSubmit({ title, content, category, author });
      setTitle("");
      setContent("");
      setAuthor("");
      setCategory("Pest Control");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow space-y-3">
      <h2 className="text-lg font-semibold mb-2">Ask a New Question</h2>

      <input
        type="text"
        placeholder="Your Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 w-full"
      />

      <input
        type="text"
        placeholder="Question Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 w-full"
      />

      <textarea
        placeholder="Describe your question..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={4}
        className="border border-gray-300 rounded px-3 py-2 w-full"
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="border border-gray-300 rounded px-3 py-2 w-full"
      >
        <option value="Pest Control">Pest Control</option>
        <option value="Crop Management">Crop Management</option>
        <option value="Market Prices">Market Prices</option>
      </select>

      <button
        type="submit"
        className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
      >
        Submit Question
      </button>
    </form>
  );
}
