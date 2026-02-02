import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";
import { meiliClient, PRODUCTS_INDEX } from "@/lib/meilisearch";

export const categoryRouter = createTRPCRouter({
  getAll: protectedProcedure.query(async ({ ctx }) => {
    const bio = await ctx.db.bio.findUnique({
      where: { userId: ctx.session.user.id },
    });

    if (!bio) return [];

    return ctx.db.category.findMany({
      where: { bioId: bio.id },
      orderBy: { order: "asc" },
      include: {
        products: {
          orderBy: { order: "asc" },
        },
      },
    });
  }),

  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1),
        description: z.string().optional(),
        icon: z.string().optional(),
        color: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const bio = await ctx.db.bio.findUnique({
        where: { userId: ctx.session.user.id },
      });

      if (!bio) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Bạn cần tạo Bio trước khi tạo danh mục",
        });
      }

      const lastCategory = await ctx.db.category.findFirst({
        where: { bioId: bio.id },
        orderBy: { order: "desc" },
      });

      return ctx.db.category.create({
        data: {
          ...input,
          bioId: bio.id,
          order: lastCategory ? lastCategory.order + 1 : 0,
        },
      });
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).optional(),
        description: z.string().optional(),
        icon: z.string().optional(),
        color: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      return ctx.db.category.update({
        where: { id },
        data,
      });
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const category = await ctx.db.category.delete({
        where: { id: input.id },
      });

      // Delete all products of this category from Meilisearch
      try {
        const index = meiliClient.index(PRODUCTS_INDEX);
        await index.deleteDocuments({
          filter: `categoryId = ${category.id}`,
        });
      } catch (error) {
        console.error("Failed to delete category products from Meilisearch:", error);
      }

      return category;
    }),

  reorder: protectedProcedure
    .input(
      z.array(
        z.object({
          id: z.string(),
          order: z.number(),
        })
      )
    )
    .mutation(async ({ ctx, input }) => {
      const updates = input.map((item) =>
        ctx.db.category.update({
          where: { id: item.id },
          data: { order: item.order },
        })
      );
      await Promise.all(updates);
      return { success: true };
    }),
});
