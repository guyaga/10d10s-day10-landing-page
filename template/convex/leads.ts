import { mutation, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const submit = mutation({
  args: { name: v.string(), email: v.string(), message: v.optional(v.string()), source: v.optional(v.string()) },
  handler: async (ctx, args) => {
    const name = args.name.trim().slice(0, 120);
    const email = args.email.trim().toLowerCase().slice(0, 200);
    if (!name) throw new ConvexError("Please write your name.");
    if (!EMAIL.test(email)) throw new ConvexError("Please check the email address.");
    const recent = await ctx.db.query("leads").withIndex("by_email", (q) => q.eq("email", email)).order("desc").first();
    if (recent && Date.now() - recent.createdAt < 60_000) return recent._id; // double click or resubmit
    return await ctx.db.insert("leads", {
      name, email,
      message: args.message?.trim().slice(0, 2000) || undefined,
      source: args.source?.slice(0, 200),
      createdAt: Date.now(),
    });
  },
});

// For a quick check from the CLI: npx convex run leads:count
export const count = query({ args: {}, handler: async (ctx) => (await ctx.db.query("leads").collect()).length });
