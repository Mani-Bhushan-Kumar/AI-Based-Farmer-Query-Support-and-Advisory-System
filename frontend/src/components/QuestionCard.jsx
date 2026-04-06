import { useState } from "react";
import { CheckCircle2, MessageSquare, User, ChevronDown, ChevronUp } from "lucide-react";

export default function QuestionCard({ question, onMarkSolved, onAddAnswer }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAnswerForm, setShowAnswerForm] = useState(false);
  const [newAnswer, setNewAnswer] = useState("");

  const handleSubmitAnswer = () => {
    if (newAnswer.trim() && onAddAnswer) {
      onAddAnswer(question.id, newAnswer);
      setNewAnswer("");
      setShowAnswerForm(false);
    }
  };

  return (
    <div
      className={`p-6 rounded-lg shadow border-l-4 ${
        question.solved ? "border-green-500 bg-green-50" : "border-yellow-500 bg-yellow-50"
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`text-xs px-2 py-1 rounded ${question.solved ? "bg-green-200" : "bg-yellow-200"}`}>
              {question.solved ? "Solved" : "Needs Answer"}
            </span>
            <span className="text-xs text-gray-500">{question.category}</span>
          </div>
          <h3 className="text-lg font-semibold mb-2">{question.title}</h3>
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{question.content}</p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <div className="flex items-center gap-1"><User className="w-3 h-3" />{question.author}</div>
            <span>{question.timestamp}</span>
            <span>{question.views} views</span>
            <span>{question.answers.length} answers</span>
          </div>
        </div>

        <button onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? <ChevronUp /> : <ChevronDown />}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4 space-y-4">
          {question.answers.map((a) => (
            <div key={a.id} className="p-3 rounded bg-white border shadow-sm">
              <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                <User className="w-3 h-3" /> {a.author} - {a.timestamp}
              </div>
              <p className="text-gray-700">{a.content}</p>
            </div>
          ))}

          {showAnswerForm ? (
            <div className="space-y-2">
              <textarea
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                rows={3}
                placeholder="Type your answer..."
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleSubmitAnswer}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Submit
                </button>
                <button
                  onClick={() => setShowAnswerForm(false)}
                  className="px-3 py-1 border rounded hover:bg-gray-100"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              {!question.solved && (
                <button
                  onClick={() => onMarkSolved(question.id)}
                  className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                >
                  <CheckCircle2 className="w-3 h-3" /> Mark Solved
                </button>
              )}
              <button
                onClick={() => setShowAnswerForm(true)}
                className="flex items-center gap-1 px-3 py-1 border rounded hover:bg-gray-100"
              >
                <MessageSquare className="w-3 h-3" /> Add Answer
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
