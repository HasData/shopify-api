const { SHOPIFY_COLLECTIONS_API, SHOPIFY_PRODUCTS_API } = require('./consts');
const { buildQuery, doRequest } = require('./utils/http');

class ShopifyAPI {
  /**
   * @param {string} apiKey - HasData API key
   */
  constructor(apiKey = null) {
    if (!apiKey) {
      throw new Error('API Key is not provided');
    }

    this.apiKey = apiKey;
  }

  request(url, params) {
    const query = buildQuery({ ...params, source: 'nodejs_sdk' });

    return doRequest(`${url}?${query}`, { apiKey: this.apiKey });
  }

  async collections(params) {
    return this.request(SHOPIFY_COLLECTIONS_API, params);
  }

  async products(params) {
    return this.request(SHOPIFY_PRODUCTS_API, params);
  }
}

module.exports = ShopifyAPI;
