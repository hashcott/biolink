import { createTRPCRouter, publicProcedure } from "./trpc";
import { bioRouter } from "./routers/bio";
import { categoryRouter } from "./routers/category";
import { productRouter } from "./routers/product";
import { searchRouter } from "./routers/search";

export const appRouter = createTRPCRouter({
  hello: publicProcedure.query(() => {
    return {
      message: "Chào mừng đến với BioLink API",
    };
  }),
  bio: bioRouter,
  category: categoryRouter,
  product: productRouter,
  search: searchRouter,
});

export type AppRouter = typeof appRouter;
