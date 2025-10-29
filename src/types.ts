export interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: number; // Milliseconds since epoch
  votes: number;
}

export interface Post {
  id: string;
  author: string;
  title: string;
  imageUrl: string;
  timestamp: number; // Milliseconds since epoch
  votes: number;
  comments: Comment[];
}

export interface MemeTemplate {
  id: string;
  name: string;
  url: string;
  textBoxes: number;
}
