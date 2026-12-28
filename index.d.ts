declare class ShopifyAPI {
  constructor(apiKey: string);

  collections(params: ShopifyAPI.CollectionsParams): Promise<Record<string, any>>;
  products(params: ShopifyAPI.ProductsParams): Promise<Record<string, any>>;
}

declare namespace ShopifyAPI {
  type CollectionsParams = {
    url: string
    limit?: number
    page?: number
  }

  type ProductsParams = CollectionsParams & {
    collection?: string
  }
}

export = ShopifyAPI;
