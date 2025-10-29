// Manual type definitions for Convex - no generated files needed!

export type Id<TableName extends string> = string & { __tableName: TableName };

// API type structure
export const api = {
  posts: {
    list: "posts:list",
    create: "posts:create",
    vote: "posts:vote",
    getUserVote: "posts:getUserVote",
  },
  comments: {
    create: "comments:create",
  },
} as const;

