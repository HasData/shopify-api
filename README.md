# Shopify Scraper API for Node.js

Get the products and collections of any Shopify store as JSON with the [Shopify Scraper API](https://hasdata.com/apis/shopify-api?utm_source=github&utm_medium=syndication&utm_campaign=shopify-api) from HasData. You only need the address of the store.

[Get an API key](https://app.hasdata.com/sign-up?utm_source=github&utm_medium=syndication&utm_campaign=shopify-api) | [API documentation](https://docs.hasdata.com/apis/shopify/products?utm_source=github&utm_medium=syndication&utm_campaign=shopify-api)

## Install

```bash
npm install shopify-scraper-api
```

## Quick start

```js
const ShopifyAPI = require('shopify-scraper-api');

const client = new ShopifyAPI('YOUR_API_KEY');

const main = async () => {
  const result = await client.products({
    url: 'https://b2bdemoexperience.myshopify.com',
    limit: 10,
  });

  result.products.forEach((product) => {
    console.log(product.title, product.variants[0].price);
  });
};

main().catch((error) => console.log(error.message));
```

## Methods and parameters

| Method | What it does |
| --- | --- |
| `products(params)` | Returns products with variants, prices, SKUs, options and images |
| `collections(params)` | Returns collections with their handles and product counts |

Get the collections of a store:

```js
client.collections({ url: 'https://b2bdemoexperience.myshopify.com' })
  .then((result) => result.collections.forEach((c) => console.log(c.handle, c.products_count)))
  .catch((error) => console.log(error.message));
```

Parameters:

| Parameter | What it does |
| --- | --- |
| `url` | Required. Address of the store |
| `limit` | Items per page, from 1 to 250 |
| `page` | Page number, starting from 1 |
| `collection` | Only for `products`. Collection handle, to get the products of one collection |

All parameters are in the documentation: [products](https://docs.hasdata.com/apis/shopify/products?utm_source=github&utm_medium=syndication&utm_campaign=shopify-api) and [collections](https://docs.hasdata.com/apis/shopify/collections?utm_source=github&utm_medium=syndication&utm_campaign=shopify-api).

## Response

Shortened:

```json
{
  "requestMetadata": {"id": "4acfe3fe-d0a1-44eb-911f-7a10283c7339", "status": "ok"},
  "products": [
    {
      "id": 9748712456514,
      "title": "Basket Weave Wool Rug",
      "handle": "basket-weave-wool-rug",
      "vendor": "Parachute Home",
      "product_type": "Rugs & Pads",
      "variants": [
        {
          "id": 49864646066498,
          "title": "5x8",
          "sku": "RUGBKTCRM5X8",
          "price": "649.00",
          "compare_at_price": null,
          "available": true
        }
      ],
      "images": [{"id": 47200952385858, "width": 1919, "height": 2400}],
      "options": [{"name": "Size", "values": ["5x8", "3x5", "8x10"]}]
    }
  ]
}
```

## Errors

The client throws an `Error` with the reason in `message` and the HTTP status in `statusCode`:

- **401**: the API key is wrong.
- **422**: a parameter is missing or invalid. The error also has `validationErrors`, a list with each field and the rule it broke.
- **429**: too many requests at the same time for your plan. Wait for a running request to finish, then try again.

```js
client.products({ limit: 10 }).catch((error) => {
  console.log(error.statusCode, error.message);
  console.log(error.validationErrors);
});
```

## Free plan

The free plan includes 1,000 credits every month, no credit card required. See [plans and pricing](https://hasdata.com/prices?utm_source=github&utm_medium=syndication&utm_campaign=shopify-api).

## Migrating from @scrapeit-cloud/shopify-api

This package was `@scrapeit-cloud/shopify-api`, formerly Scrape-It.Cloud. Your API key stays the same.

```bash
npm uninstall @scrapeit-cloud/shopify-api
npm install shopify-scraper-api
```

```js
// before
const ShopifyAPI = require('@scrapeit-cloud/shopify-api');
// after
const ShopifyAPI = require('shopify-scraper-api');
```

## License

MIT

HasData is an independent service and is not affiliated with, endorsed by, or sponsored by Shopify Inc. Shopify is a trademark of its respective owner.
