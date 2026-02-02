import { scrapeProduct } from "./scraper";
import axios from "axios";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Product Scraper", () => {
  it("should scrape product data from TikTok", async () => {
    const mockHtml = `
      <html>
        <title>TikTok Product Name</title>
        <meta name="description" content="Product description">
        <meta property="og:image" content="https://example.com/image.jpg">
      </html>
    `;
    mockedAxios.get.mockResolvedValueOnce({ data: mockHtml });

    const result = await scrapeProduct("https://tiktok.com/product/123");

    expect(result).toEqual({
      name: "TikTok Product Name",
      description: "Product description",
      imageUrl: "https://example.com/image.jpg",
      platform: "tiktok",
      price: undefined,
    });
  });

  it("should identify Shopee platform", async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: "<html></html>" });
    const result = await scrapeProduct("https://shopee.vn/product/123");
    expect(result.platform).toBe("shopee");
  });

  it("should identify Lazada platform", async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: "<html></html>" });
    const result = await scrapeProduct("https://lazada.vn/product/123");
    expect(result.platform).toBe("lazada");
  });
});
