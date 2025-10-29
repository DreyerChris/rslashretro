import { Post } from "../types";
import PostCard from "./PostCard";

interface FeedProps {
  posts: Post[];
  onVote: (postId: string, delta: number) => void;
  onAddComment: (postId: string, content: string) => void;
  currentUserId: string;
}

export default function Feed({
  posts,
  onVote,
  onAddComment,
  currentUserId,
}: FeedProps) {
  if (posts.length === 0) {
    return (
      <div className="bg-[#1a1a1b] rounded-2xl shadow-xl p-12 text-center border border-[#343536]">
        <h2 className="text-2xl font-bold text-[#d7dadc] mb-2">
          Welcome to r/Retro!
        </h2>
        <p className="text-[#818384] mb-4">
          No memes yet. Be the first to create one for your retrospective!
        </p>
        <p className="text-sm text-[#6a6b6c]">
          Click the "Create Meme" button above to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onVote={onVote}
          onAddComment={onAddComment}
          currentUserId={currentUserId}
        />
      ))}
    </div>
  );
}
