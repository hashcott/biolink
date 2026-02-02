import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";
import { scrapeProduct } from "@/utils/scraper";
import { syncProductToMeili, deleteProductFromMeili } from "@/lib/meilisearch";

export const productRouter = createTRPCRouter({
  scrape: protectedProcedure
    .input(z.object({ url: z.string().url() }))
    .mutation(async ({ input }) => {
      return await scrapeProduct(input.url);
    }),

  create: protectedProcedure
    .input(
      z.object({
        categoryId: z.string(),
        name: z.string().min(1),
        description: z.string().optional(),
        price: z.number().optional(),
        imageUrl: z.string().optional(),
        affiliateLink: z.string().url(),
        platform: z.string(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const category = await ctx.db.category.findUnique({
        where: { id: input.categoryId },
        select: { bioId: true },
      });

      if (!category) {
        throw new Error("Category not found");
      }

      const lastProduct = await ctx.db.product.findFirst({
        where: { categoryId: input.categoryId },
        orderBy: { order: "desc" },
      });

      const product = await ctx.db.product.create({
        data: {
          ...input,
          order: lastProduct ? lastProduct.order + 1 : 0,
        },
      });

      // Sync to Meilisearch
      await syncProductToMeili(product, category.bioId);

      return product;
    }),

  update: protectedProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().min(1).optional(),
        description: z.string().optional(),
        price: z.number().optional(),
        imageUrl: z.string().optional(),
        affiliateLink: z.string().url().optional(),
        platform: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;
      const product = await ctx.db.product.update({
        where: { id },
        include: {
          category: {
            select: { bioId: true },
          },
        },
        data,
      });

      // Sync to Meilisearch
      await syncProductToMeili(product, product.category.bioId);

      return product;
    }),

  delete: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      const product = await ctx.db.product.delete({
        where: { id: input.id },
      });

      // Delete from Meilisearch
      await deleteProductFromMeili(product.id);

      return product;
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
        ctx.db.product.update({
          where: { id: item.id },
          data: { order: item.order },
        })
      );
      await Promise.all(updates);
      return { success: true };
    }),
});
