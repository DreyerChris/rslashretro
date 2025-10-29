import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

export const list = query({
  handler: async (ctx) => {
    // Get posts ordered by timestamp (newest first)
    const posts = await ctx.db
      .query("posts")
      .withIndex("by_timestamp")
      .order("desc")
      .collect();

    // Get all comments for each post
    const postsWithDetails = await Promise.all(
      posts.map(async (post) => {
        const comments = await ctx.db
          .query("comments")
          .withIndex("by_post", (q) => q.eq("postId", post._id))
          .collect();

        return {
          ...post,
          id: post._id,
          // Keep timestamp as number, convert on frontend
          comments: comments.map((c) => ({
            ...c,
            id: c._id,
            // Keep timestamp as number, convert on frontend
            votes: 0,
          })),
        };
      })
    );

    return postsWithDetails;
  },
});

export const create = mutation({
  args: {
    author: v.string(),
    title: v.string(),
    imageUrl: v.string(),
  },
  handler: async (ctx, args) => {
    const postId = await ctx.db.insert("posts", {
      author: args.author,
      title: args.title,
      imageUrl: args.imageUrl,
      votes: 0,
      timestamp: Date.now(),
    });
    return postId;
  },
});

export const vote = mutation({
  args: {
    postId: v.id("posts"),
    userId: v.string(),
    delta: v.number(),
  },
  handler: async (ctx, args) => {
    const post = await ctx.db.get(args.postId);
    if (!post) return;

    // Check if user already voted
    const existingVote = await ctx.db
      .query("votes")
      .withIndex("by_post_and_user", (q) =>
        q.eq("postId", args.postId).eq("userId", args.userId)
      )
      .first();

    if (existingVote) {
      // User already voted, update or remove
      if (args.delta === 0) {
        // Remove vote
        await ctx.db.delete(existingVote._id);
        await ctx.db.patch(args.postId, {
          votes: post.votes - existingVote.value,
        });
      } else {
        // Change vote
        const diff = args.delta - existingVote.value;
        await ctx.db.patch(existingVote._id, { value: args.delta });
        await ctx.db.patch(args.postId, { votes: post.votes + diff });
      }
    } else {
      // New vote
      await ctx.db.insert("votes", {
        postId: args.postId,
        userId: args.userId,
        value: args.delta,
      });
      await ctx.db.patch(args.postId, { votes: post.votes + args.delta });
    }
  },
});

export const getUserVote = query({
  args: {
    postId: v.id("posts"),
    userId: v.string(),
  },
  handler: async (ctx, args) => {
    const vote = await ctx.db
      .query("votes")
      .withIndex("by_post_and_user", (q) =>
        q.eq("postId", args.postId).eq("userId", args.userId)
      )
      .first();
    return vote?.value ?? 0;
  },
});
