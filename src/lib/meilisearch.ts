import { MeiliSearch } from "meilisearch";

export const meiliClient = new MeiliSearch({
  host: process.env.MEILISEARCH_HOST || "http://127.0.0.1:7700",
  apiKey: process.env.MEILISEARCH_MASTER_KEY || "masterKey",
});

export const PRODUCTS_INDEX = "products";

export const initMeili = async () => {
  try {
    const index = await meiliClient.index(PRODUCTS_INDEX);
    await index.updateSettings({
      searchableAttributes: ["name", "description", "platform"],
      filterableAttributes: ["platform", "categoryId", "bioId"],
      sortableAttributes: ["price", "createdAt"],
      rankingRules: [
        "words",
        "typo",
        "proximity",
        "attribute",
        "sort",
        "exactness",
      ],
    });
    console.log("Meilisearch initialized");
  } catch (error) {
    console.error("Meilisearch initialization failed:", error);
  }
};

// Initialize on load
initMeili().catch(console.error);

export const syncProductToMeili = async (product: any, bioId: string) => {
  try {
    const index = meiliClient.index(PRODUCTS_INDEX);
    await index.addDocuments([
      {
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        imageUrl: product.imageUrl,
        affiliateLink: product.affiliateLink,
        platform: product.platform,
        categoryId: product.categoryId,
        bioId: bioId,
        createdAt: product.createdAt.getTime(),
      },
    ]);
  } catch (error) {
    console.error("Failed to sync product to Meilisearch:", error);
  }
};

export const deleteProductFromMeili = async (productId: string) => {
  try {
    const index = meiliClient.index(PRODUCTS_INDEX);
    await index.deleteDocument(productId);
  } catch (error) {
    console.error("Failed to delete product from Meilisearch:", error);
  }
};
