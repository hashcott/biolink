import axios from "axios";
import * as cheerio from "cheerio";

export interface ScrapedProduct {
  name: string;
  price?: number;
  imageUrl?: string;
  description?: string;
  platform: string;
}

export async function scrapeProduct(url: string): Promise<ScrapedProduct> {
  let platform = "unknown";
  if (url.includes("shopee.vn")) platform = "shopee";
  else if (url.includes("tiktok.com")) platform = "tiktok";
  else if (url.includes("lazada.vn")) platform = "lazada";

  try {
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
      timeout: 5000,
    });

    const $ = cheerio.load(data);
    
    // Basic OG tag extraction
    const name = $('meta[property="og:title"]').attr("content") || $("title").text();
    const imageUrl = $('meta[property="og:image"]').attr("content");
    const description = $('meta[property="og:description"]').attr("content") || $('meta[name="description"]').attr("content");
    
    // Price extraction is tricky and platform-specific
    // This is a very simplified version
    let price: number | undefined = undefined;
    
    return {
      name: name.trim(),
      imageUrl,
      description: description?.trim(),
      platform,
      price,
    };
  } catch (error) {
    console.error("Scraping error:", error);
    return {
      name: "Sản phẩm mới",
      platform,
    };
  }
}
