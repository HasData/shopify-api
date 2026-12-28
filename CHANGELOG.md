# Changelog

## 1.1.0

- Fixed: every request returned 404, because the client called an old address.
- Renamed: `@scrapeit-cloud/shopify-api` is now `shopify-scraper-api`.
- Fixed: the TypeScript types now compile and match the module.
- Changed: errors carry `statusCode` and `validationErrors`.
- Added: a request timeout of 300 seconds.
