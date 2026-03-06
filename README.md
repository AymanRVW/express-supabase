# Express Backend Starter

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

3. Start development server:

```bash
npm run dev
```

## Available endpoints

- `GET /health`
- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `GET /api/posts`
- `GET /api/posts/:id`
- `POST /api/posts`
- `GET /api/shopify/products`

## Shopify setup

Set these values in `.env`:

```env
SHOPIFY_STORE_DOMAIN=your-store-name.myshopify.com
SHOPIFY_ADMIN_ACCESS_TOKEN=shpat_your_admin_api_access_token
SHOPIFY_API_VERSION=2025-10
```

Notes:
- `SHOPIFY_ADMIN_ACCESS_TOKEN` must come from a Custom App in your Shopify test store.
- The app needs `read_products` Admin API scope.

## Swagger docs

After running the server, open:

- `http://localhost:5051/api-docs`

### Example POST body (users)

```json
{
  "name": "Jane Doe",
  "email": "jane@example.com"
}
```

### Example POST body (posts)

```json
{
  "title": "Hello",
  "content": "World"
}
```
