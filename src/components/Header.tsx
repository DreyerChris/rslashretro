import { MessageSquare, Plus, User } from "lucide-react";

interface HeaderProps {
  onCreatePost: () => void;
  username: string;
}

export default function Header({ onCreatePost, username }: HeaderProps) {
  return (
    <header className="bg-[#1a1a1b] border-b border-[#343536] sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <MessageSquare className="w-8 h-8 text-[#ff4500]" />
          <div>
            <h1 className="text-xl font-bold text-[#d7dadc]">
              r/<span className="text-[#ff4500]">Retro</span>
            </h1>
            <p className="text-xs text-[#818384]">Team Retrospective</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-[#818384]">
            <User className="w-4 h-4" />
            <span className="text-sm font-semibold">u/{username}</span>
          </div>
          <button
            onClick={onCreatePost}
            className="flex items-center space-x-2 bg-[#ff4500] hover:bg-[#ff5722] text-white px-5 py-2 rounded-full font-bold transition-all duration-200 shadow-md hover:shadow-lg transform hover:scale-105"
          >
            <Plus className="w-5 h-5" />
            <span>Create Meme</span>
          </button>
        </div>
      </div>
    </header>
  );
}
