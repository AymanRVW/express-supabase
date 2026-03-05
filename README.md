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

## Swagger docs

After running the server, open:

- `http://localhost:5000/api-docs`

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
