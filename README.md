# Astro Starter Kit: E-Commerce

A modern, full-stack e-commerce application built with Astro, React, Vue, and Express. Deploy anywhere for free with a serverless-ready architecture.

## Features

- **Multi-Platform Frontend**
  - Blazing fast Astro-based storefront
  - React & Vue components support
  - Responsive design for all devices
  - SEO optimized pages

- **Powerful Backend**
  - RESTful API with Express
  - Clean Architecture & DDD principles
  - TypeScript for type safety
  - JWT Authentication

- **Developer Experience**
  - Hot reloading in development
  - TypeScript support
  - ESLint & Prettier
  - Git hooks with Husky

## Project Structure

```
/
├── public/             # Static assets
├── server/             # Express backend
│   ├── src/
│   │   ├── api/       # API controllers & routes
│   │   ├── app/       # Application layer (use cases)
│   │   ├── core/      # Domain layer (entities, repositories)
│   │   └── infrastructure/ # Database, config, etc.
├── src/
│   ├── components/    # Shared UI components
│   ├── layouts/       # Page layouts
│   ├── pages/         # Astro pages
│   └── styles/        # Global styles
└── package.json
```

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ecommerce-starter.git
   cd ecommerce-starter
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development servers**
   ```bash
   # Start frontend (Astro)
   npm run dev
   
   # In a new terminal, start the backend
   npm run dev:server
   ```

5. **Open your browser**
   - Frontend: http://localhost:3000
   - API: http://localhost:5000

## Development Commands

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Install dependencies                            |
| `npm run dev`             | Start frontend dev server (Astro)               |
| `npm run dev:server`      | Start backend dev server (Express)              |
| `npm run build`           | Build for production                           |
| `npm run preview`         | Preview production build locally                |
| `npm run test`            | Run tests                                       |
| `npm run lint`            | Run linter                                      |
| `npm run format`          | Format code with Prettier                       |

## Deployment

### Free Hosting Options

1. **Frontend**
   - [Vercel](https://vercel.com)
   - [Netlify](https://www.netlify.com/)
   - [Cloudflare Pages](https://pages.cloudflare.com/)

2. **Backend**
   - [Railway](https://railway.app/)
   - [Render](https://render.com/)
   - [Fly.io](https://fly.io/)

### One-Click Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ecommerce-starter)

## Documentation

- [Architecture Overview](./docs/ARCHITECTURE.md)
- [API Reference](./docs/API.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [Contributing Guide](./docs/CONTRIBUTING.md)

## Contributing

Contributions are welcome! Please read our [Contributing Guide](CONTRIBUTING.md) to get started.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [Astro](https://astro.build/)
- [Express](https://expressjs.com/)
- [React](https://reactjs.org/)
- [Vue](https://vuejs.org/)
- And all the amazing open-source libraries we depend on!
