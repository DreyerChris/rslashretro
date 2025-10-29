import { useState } from "react";
import { User, Send } from "lucide-react";
import { Comment } from "../types";

interface CommentSectionProps {
  comments: Comment[];
  onAddComment: (content: string) => void;
}

export default function CommentSection({
  comments,
  onAddComment,
}: CommentSectionProps) {
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newComment.trim()) {
      onAddComment(newComment);
      setNewComment("");
    }
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);

    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "just now";
  };

  return (
    <div className="mt-4 pt-4 border-t border-[#343536]">
      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="relative">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="w-full px-4 py-3 pr-12 bg-[#272729] border border-[#343536] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4500] text-[#d7dadc] placeholder-[#818384]"
          />
          <button
            type="submit"
            disabled={!newComment.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#ff4500] hover:text-[#ff5722] disabled:text-[#4a4a4b] disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-3">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-[#272729] rounded-lg p-3 border border-[#343536]"
          >
            <div className="flex items-center space-x-2 text-xs text-[#818384] mb-1">
              <User className="w-3 h-3" />
              <span className="font-semibold hover:underline cursor-pointer">
                u/{comment.author}
              </span>
              <span>•</span>
              <span>{formatTime(comment.timestamp)}</span>
            </div>
            <p className="text-sm text-[#d7dadc]">{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
