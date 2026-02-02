import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "../trpc";
import { meiliClient, PRODUCTS_INDEX } from "@/lib/meilisearch";

export const searchRouter = createTRPCRouter({
  products: publicProcedure
    .input(
      z.object({
        query: z.string(),
        limit: z.number().default(20),
        offset: z.number().default(0),
        filter: z.string().optional(),
        sort: z.array(z.string()).optional(),
      })
    )
    .query(async ({ input }) => {
      const index = meiliClient.index(PRODUCTS_INDEX);
      const results = await index.search(input.query, {
        limit: input.limit,
        offset: input.offset,
        filter: input.filter,
        sort: input.sort,
      });
      return results;
    }),
});
