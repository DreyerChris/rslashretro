// Manual type definitions for Convex - no generated files needed!

export type Id<TableName extends string> = string & { __tableName: TableName };

// Helper to create function references
function createFunctionReference(path: string) {
  return path as any;
}

// API function references
export const api = {
  posts: {
    list: createFunctionReference("posts:list"),
    create: createFunctionReference("posts:create"),
    vote: createFunctionReference("posts:vote"),
    getUserVote: createFunctionReference("posts:getUserVote"),
  },
  comments: {
    create: createFunctionReference("comments:create"),
  },
};
