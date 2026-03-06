const DEFAULT_SHOPIFY_API_VERSION = process.env.SHOPIFY_API_VERSION || '2025-10';

function getShopifyConfig() {
  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
  const accessToken = process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;

  if (!storeDomain || !accessToken) {
    const error = new Error(
      'Missing Shopify config. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_ADMIN_ACCESS_TOKEN in your .env file.'
    );
    error.status = 500;
    throw error;
  }

  return {
    storeDomain,
    accessToken,
    apiVersion: DEFAULT_SHOPIFY_API_VERSION,
  };
}

function extractNextPageInfo(linkHeader) {
  if (!linkHeader) {
    return null;
  }

  const parts = linkHeader.split(',');
  const nextPart = parts.find((part) => part.includes('rel="next"'));

  if (!nextPart) {
    return null;
  }

  const match = nextPart.match(/page_info=([^&>]+)/);
  return match ? match[1] : null;
}

async function fetchProductsPage({ storeDomain, accessToken, apiVersion, limit, pageInfo }) {
  const baseUrl = `https://${storeDomain}/admin/api/${apiVersion}/products.json`;
  const url = new URL(baseUrl);
  url.searchParams.set('limit', String(limit));

  if (pageInfo) {
    url.searchParams.set('page_info', pageInfo);
  }

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'X-Shopify-Access-Token': accessToken,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    const error = new Error(`Shopify API request failed (${response.status}): ${errorBody}`);
    error.status = response.status;
    throw error;
  }

  const body = await response.json();
  const nextPageInfo = extractNextPageInfo(response.headers.get('link'));

  return {
    products: body.products || [],
    nextPageInfo,
  };
}

async function fetchAllProducts() {
  const { storeDomain, accessToken, apiVersion } = getShopifyConfig();
  const limit = 250;
  const allProducts = [];

  let nextPageInfo = null;

  do {
    const page = await fetchProductsPage({
      storeDomain,
      accessToken,
      apiVersion,
      limit,
      pageInfo: nextPageInfo,
    });

    allProducts.push(...page.products);
    nextPageInfo = page.nextPageInfo;
  } while (nextPageInfo);

  return allProducts;
}

async function fetchProductById(id) {
  const { storeDomain, accessToken, apiVersion } = getShopifyConfig();
  const url = `https://${storeDomain}/admin/api/${apiVersion}/products/${id}.json`;

  const response = await fetch(url, {
    method: 'GET',
    headers: {
      'X-Shopify-Access-Token': accessToken,
      'Content-Type': 'application/json',
    },
  });

  if (response.status === 404) {
    const error = new Error(`Product with id ${id} not found`);
    error.status = 404;
    throw error;
  }

  if (!response.ok) {
    const errorBody = await response.text();
    const error = new Error(`Shopify API request failed (${response.status}): ${errorBody}`);
    error.status = response.status;
    throw error;
  }

  const body = await response.json();
  return body.product || null;
}

module.exports = {
  fetchAllProducts,
  fetchProductById,
};
