import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    postId: v.id("posts"),
    author: v.string(),
    content: v.string(),
  },
  handler: async (ctx, args) => {
    const commentId = await ctx.db.insert("comments", {
      postId: args.postId,
      author: args.author,
      content: args.content,
      timestamp: Date.now(),
    });
    return commentId;
  },
});
