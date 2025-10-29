import { useState } from "react";
import { User } from "lucide-react";

interface UsernameModalProps {
  onSubmit: (username: string) => void;
}

export default function UsernameModal({ onSubmit }: UsernameModalProps) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim()) {
      onSubmit(username.trim());
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#1a1a1b] rounded-2xl shadow-2xl border border-[#343536] p-8 max-w-md w-full">
        <div className="flex items-center justify-center mb-6">
          <div className="bg-[#ff4500] p-4 rounded-full">
            <User className="w-8 h-8 text-white" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-[#d7dadc] text-center mb-2">
          Welcome to r/Retro!
        </h2>
        <p className="text-[#818384] text-center mb-6">
          Enter your name to start creating and commenting on memes
        </p>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-sm font-semibold text-[#d7dadc] mb-2">
              Your Name
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your name..."
              autoFocus
              className="w-full px-4 py-3 bg-[#272729] border border-[#343536] text-[#d7dadc] placeholder-[#818384] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4500] text-lg"
            />
          </div>

          <button
            type="submit"
            disabled={!username.trim()}
            className="w-full bg-[#ff4500] hover:bg-[#ff5722] text-white px-6 py-3 rounded-lg font-bold transition-all duration-200 disabled:bg-[#4a4a4b] disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
          >
            Continue
          </button>
        </form>

        <p className="text-xs text-[#6a6b6c] text-center mt-4">
          Your name will be saved for this session
        </p>
      </div>
    </div>
  );
}

