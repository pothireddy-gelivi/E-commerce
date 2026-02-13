# E-Commerce Frontend

A beautiful, modern React e-commerce frontend built with Vite, Tailwind CSS, and Zustand state management.

## Features

- 🛍️ **Product Browsing**: Browse products with categories, sorting, and pagination
- 🛒 **Shopping Cart**: Add/remove items, manage quantities
- 💳 **Checkout**: Complete order with shipping and payment details
- 👤 **User Authentication**: Register, login, manage profile
- 📦 **Order Management**: View order history and status
- ⭐ **Product Reviews**: Read and add product reviews
- 📱 **Responsive Design**: Mobile-friendly interface
- ⚡ **Fast Performance**: Built with Vite for instant hot module replacement

## Tech Stack

- **React 18.2** - UI library
- **Vite 4.3** - Build tool with instant HMR
- **Tailwind CSS 3.3** - Utility-first CSS framework
- **Zustand 4.3** - Lightweight state management
- **Axios 1.4** - HTTP client for API calls
- **React Router 6.11** - Client-side routing

## Project Structure

```
frontend/
├── src/
│   ├── pages/           # Page components (Home, Products, Cart, etc.)
│   ├── components/      # Reusable components (Navbar, Footer, etc.)
│   ├── store/          # Zustand stores (auth, cart, products, orders)
│   ├── App.jsx         # Main app with routing
│   ├── main.jsx        # React entry point
│   └── index.css       # Tailwind + custom styles
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
├── tailwind.config.js  # Tailwind configuration
└── postcss.config.js   # PostCSS configuration
```

## Installation

### Prerequisites

- Node.js 14+ and npm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development

### Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`. The API proxy is configured to connect to `http://localhost:5000`.

### Build for Production

```bash
npm run build
```

Creates optimized build in the `dist/` directory.

## API Configuration

The frontend is configured to connect to a backend API at `http://localhost:5000`. This is configured in `vite.config.js`:

```javascript
server: {
  proxy: {
    '/api': 'http://localhost:5000'
  }
}
```

## Store Structure

### authStore

- **State**: user, token, isLoading, error
- **Methods**: register(), login(), logout(), checkAuth(), updateProfile()
- **Storage**: JWT token stored in localStorage

### cartStore

- **State**: cart, isLoading, error
- **Methods**: fetchCart(), addToCart(), updateCartItem(), removeFromCart(), clearCart()

### productStore

- **State**: products, currentProduct, isLoading, error
- **Methods**: fetchProducts(), getProduct(), addReview()

### orderStore

- **State**: orders, currentOrder, isLoading, error
- **Methods**: createOrder(), fetchOrders(), getOrder(), processPayment(), cancelOrder()

## Pages

| Page           | Route         | Protected | Description                                  |
| -------------- | ------------- | --------- | -------------------------------------------- |
| Home           | /             | No        | Landing page with hero and featured products |
| Products       | /products     | No        | Product catalog with filters and pagination  |
| Product Detail | /products/:id | No        | Single product view with reviews             |
| Cart           | /cart         | No        | Shopping cart management                     |
| Checkout       | /checkout     | Yes       | Order creation with shipping/payment         |
| Login          | /login        | No        | User authentication                          |
| Register       | /register     | No        | User registration                            |
| Profile        | /profile      | Yes       | User profile management                      |
| Orders         | /orders       | Yes       | Order history                                |
| Not Found      | \*            | No        | 404 error page                               |

## Component Hierarchy

```
App
├── Navbar
├── [Page Component]
│   ├── ProductCard (in Home, Products)
│   └── [Page-specific components]
└── Footer
```

## Responsive Design

The app is fully responsive with breakpoints:

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

All components use Tailwind's responsive utilities (sm:, md:, lg:, xl:).

## Demo Credentials

For testing with the seeded database:

**Email**: john@example.com
**Password**: password123

## Customization

### Colors

Edit `tailwind.config.js` to customize colors:

```javascript
colors: {
  primary: '#3B82F6',    // Blue
  secondary: '#10B981'   // Green
}
```

### Styles

Add custom CSS in `src/index.css`:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* Custom styles below */
@layer components {
  .custom-class {
    @apply px-4 py-2 rounded bg-primary text-white;
  }
}
```

## Running Full Stack

To run both frontend and backend:

```bash
# Terminal 1 - Backend (from project root)
cd backend
npm run dev

# Terminal 2 - Frontend (from project root)
cd frontend
npm run dev
```

Then visit `http://localhost:3000` in your browser.

## Troubleshooting

### API Connection Issues

- Ensure backend is running on port 5000
- Check that Vite proxy is configured correctly in `vite.config.js`
- Check browser console for CORS errors

### Styling Issues

- Run `npm run dev` to rebuild Tailwind
- Clear browser cache (Ctrl+Shift+Delete)
- Make sure `index.css` is imported in `main.jsx`

### State Management Issues

- Verify localStorage isn't blocked
- Check if token is being saved after login
- Open DevTools → Application → LocalStorage to inspect

## Performance

The app is optimized for performance:

- Code splitting with React Router
- Lazy loading of components
- Image optimization
- CSS minification with Tailwind
- Vite's fast build pipeline

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions

## Contributing

To add new features:

1. Create components in `src/components/`
2. Create pages in `src/pages/`
3. Add routes in `src/App.jsx`
4. Use appropriate Zustand stores for state

## License

This project is part of the E-Commerce Platform. See main project README for license information.

## Support

For issues or questions:

1. Check the backend API logs
2. Open browser DevTools (F12)
3. Check Network tab for failed requests
4. Review console for error messages
