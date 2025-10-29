import { useState } from "react";
import { ArrowUp, ArrowDown, MessageSquare, User } from "lucide-react";
import { Post } from "../types";
import CommentSection from "./CommentSection";

interface PostCardProps {
  post: Post;
  onVote: (postId: string, delta: number) => void;
  onAddComment: (postId: string, content: string) => void;
  currentUserId: string;
}

export default function PostCard({
  post,
  onVote,
  onAddComment,
  currentUserId,
}: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [userVote, setUserVote] = useState<"up" | "down" | null>(null);

  const handleVote = (type: "up" | "down") => {
    if (userVote === type) {
      // Remove vote
      onVote(post.id, type === "up" ? -1 : 1);
      setUserVote(null);
    } else if (userVote === null) {
      // Add new vote
      onVote(post.id, type === "up" ? 1 : -1);
      setUserVote(type);
    } else {
      // Change vote
      onVote(post.id, type === "up" ? 2 : -2);
      setUserVote(type);
    }
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return "just now";
  };

  return (
    <div className="bg-[#1a1a1b] rounded-2xl shadow-xl overflow-hidden hover:border-[#343536] border border-[#343536] transition-all duration-200">
      <div className="flex">
        {/* Vote Section */}
        <div className="bg-[#0f0f10] px-4 py-3 flex flex-col items-center space-y-1">
          <button
            onClick={() => handleVote("up")}
            className={`p-1 rounded-md hover:bg-[#1a1a1b] transition-colors ${
              userVote === "up" ? "text-[#ff4500]" : "text-[#818384]"
            }`}
          >
            <ArrowUp className="w-6 h-6" />
          </button>
          <span
            className={`font-bold text-sm ${
              post.votes > 0
                ? "text-[#ff4500]"
                : post.votes < 0
                  ? "text-[#7193ff]"
                  : "text-[#d7dadc]"
            }`}
          >
            {post.votes}
          </span>
          <button
            onClick={() => handleVote("down")}
            className={`p-1 rounded-md hover:bg-[#1a1a1b] transition-colors ${
              userVote === "down" ? "text-[#7193ff]" : "text-[#818384]"
            }`}
          >
            <ArrowDown className="w-6 h-6" />
          </button>
        </div>

        {/* Content Section */}
        <div className="flex-1 p-4">
          {/* Post Header */}
          <div className="flex items-center space-x-2 text-sm text-[#818384] mb-2">
            <User className="w-4 h-4" />
            <span className="font-semibold hover:underline cursor-pointer">
              u/{post.author}
            </span>
            <span>•</span>
            <span>{formatTime(post.timestamp)}</span>
          </div>

          {/* Post Title */}
          <h2 className="text-lg font-semibold text-[#d7dadc] mb-3 hover:text-[#ff4500] transition-colors cursor-pointer">
            {post.title}
          </h2>

          {/* Post Image */}
          <div className="mb-3">
            <img
              src={post.imageUrl}
              alt={post.title}
              className="max-w-full h-auto rounded-xl"
            />
          </div>

          {/* Actions */}
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center space-x-2 text-[#818384] hover:bg-[#272729] px-3 py-2 rounded-lg transition-colors font-bold"
          >
            <MessageSquare className="w-5 h-5" />
            <span>
              {post.comments.length}{" "}
              {post.comments.length === 1 ? "Comment" : "Comments"}
            </span>
          </button>

          {/* Comments Section */}
          {showComments && (
            <CommentSection
              comments={post.comments}
              onAddComment={(content) => onAddComment(post.id, content)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
