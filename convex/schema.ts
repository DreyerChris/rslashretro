import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  posts: defineTable({
    author: v.string(),
    title: v.string(),
    imageUrl: v.string(),
    votes: v.number(),
    timestamp: v.number(),
  }).index("by_timestamp", ["timestamp"]),

  comments: defineTable({
    postId: v.id("posts"),
    author: v.string(),
    content: v.string(),
    timestamp: v.number(),
  }).index("by_post", ["postId"]),

  votes: defineTable({
    postId: v.id("posts"),
    userId: v.string(),
    value: v.number(), // 1 for upvote, -1 for downvote
  }).index("by_post_and_user", ["postId", "userId"]),
});
