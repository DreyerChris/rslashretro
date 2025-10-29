import { useState, useEffect } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";
import { Id } from "../convex/_generated/dataModel";
import Header from "./components/Header";
import Feed from "./components/Feed";
import MemeGenerator from "./components/MemeGenerator";
import UsernameModal from "./components/UsernameModal";

function App() {
  const [username, setUsername] = useState<string | null>(null);
  const [showMemeGenerator, setShowMemeGenerator] = useState(false);
  const [userId] = useState(() => {
    // Generate a unique user ID for this browser session
    const stored = localStorage.getItem("retroUserId");
    if (stored) return stored;
    const newId = `user_${Date.now()}_${Math.random()
      .toString(36)
      .substr(2, 9)}`;
    localStorage.setItem("retroUserId", newId);
    return newId;
  });

  const posts = useQuery(api.posts.list) ?? [];
  const createPost = useMutation(api.posts.create);
  const voteOnPost = useMutation(api.posts.vote);
  const addComment = useMutation(api.comments.create);

  // Load username from localStorage
  useEffect(() => {
    const storedUsername = localStorage.getItem("retroUsername");
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const handleUsernameSubmit = (name: string) => {
    setUsername(name);
    localStorage.setItem("retroUsername", name);
  };

  const handleAddPost = async (title: string, imageUrl: string) => {
    if (!username) return;
    await createPost({ author: username, title, imageUrl });
    setShowMemeGenerator(false);
  };

  const handleVote = async (postId: string, delta: number) => {
    await voteOnPost({ postId: postId as Id<"posts">, userId, delta });
  };

  const handleAddComment = async (postId: string, content: string) => {
    if (!username) return;
    await addComment({
      postId: postId as Id<"posts">,
      author: username,
      content,
    });
  };

  if (!username) {
    return <UsernameModal onSubmit={handleUsernameSubmit} />;
  }

  return (
    <div className="min-h-screen bg-[#030303]">
      <Header
        onCreatePost={() => setShowMemeGenerator(true)}
        username={username}
      />

      <div className="max-w-5xl mx-auto py-6 px-4">
        {showMemeGenerator ? (
          <MemeGenerator
            onCancel={() => setShowMemeGenerator(false)}
            onSave={handleAddPost}
          />
        ) : (
          <Feed
            posts={posts}
            onVote={handleVote}
            onAddComment={handleAddComment}
            currentUserId={userId}
          />
        )}
      </div>
    </div>
  );
}

export default App;
