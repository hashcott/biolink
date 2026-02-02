import { z } from "zod";
import { createTRPCRouter, protectedProcedure, publicProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";

export const bioRouter = createTRPCRouter({
  getMine: protectedProcedure.query(async ({ ctx }) => {
    const bio = await ctx.db.bio.findUnique({
      where: { userId: ctx.session.user.id },
      include: {
        categories: {
          include: {
            products: true,
          },
          orderBy: {
            order: "asc",
          },
        },
      },
    });
    return bio;
  }),

  getByUsername: publicProcedure
    .input(z.object({ username: z.string() }))
    .query(async ({ ctx, input }) => {
      const bio = await ctx.db.bio.findUnique({
        where: { username: input.username },
        include: {
          categories: {
            include: {
              products: true,
            },
            orderBy: {
              order: "asc",
            },
          },
        },
      });

      if (!bio) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Không tìm thấy trang Bio này",
        });
      }

      return bio;
    }),

  update: protectedProcedure
    .input(
      z.object({
        username: z.string().min(3).max(20).optional(),
        displayName: z.string().min(1).optional(),
        description: z.string().max(500).optional(),
        avatarUrl: z.string().url().optional().or(z.literal("")),
        theme: z.string().optional(),
        config: z.any().optional(),
        socials: z.any().optional(),
        contact: z.any().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const bio = await ctx.db.bio.upsert({
        where: { userId: ctx.session.user.id },
        update: input,
        create: {
          ...input,
          userId: ctx.session.user.id,
          username: input.username ?? `user_${ctx.session.user.id.slice(0, 8)}`,
          displayName: input.displayName ?? ctx.session.user.name ?? "Người dùng mới",
        },
      });
      return bio;
    }),
});
