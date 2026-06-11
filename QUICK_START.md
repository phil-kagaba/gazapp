# GazApp - Quick Start Guide

## 🚀 Getting Started

This guide will help you run the GazApp (Gas Delivery Web Application) on your local machine.

## ✅ Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16 or higher) - Download from [nodejs.org](https://nodejs.org)
- **npm** (comes with Node.js) or **yarn**

### Verify Installation

```bash
node --version
npm --version
```

## 📦 Installation

### Step 1: Navigate to Project Directory

```bash
cd c:\Users\user\Documents\Gazapp\my-app
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React
- React Router DOM
- Vite
- ESLint

**Note:** If installation fails, try clearing npm cache:

```bash
npm cache clean --force
npm install
```

## 🏃 Running the Application

### Start Development Server

```bash
npm run dev
```

The application will start and display a message like:

```
  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Access the Application

Open your browser and navigate to:

```
http://localhost:5173
```

You should see the GazApp landing page with two options:
- **Continue as Customer** - Shop for gas products
- **Continue as Seller** - Manage products and orders

## 👤 Test Accounts

### For Customer

1. Click "Continue as Customer" on the landing page
2. Click "Login" or "Register"
3. Use any email and password (mock authentication is enabled)
4. Example:
   - Email: `customer@example.com`
   - Password: `password123`

### For Seller

1. Click "Continue as Seller" on the landing page
2. Click "Login" or "Register"
3. Use any email and password
4. Example:
   - Email: `seller@example.com`
   - Password: `password123`

## 📱 Testing the App

### Customer Features to Test

1. **Landing Page** (`/`)
   - Click "Continue as Customer" button
   - Explore the feature cards and statistics

2. **Product Listing** (`/customer/products`)
   - Browse gas cylinders
   - Use search to filter products
   - Sort by price or rating
   - Filter by category

3. **Shopping Cart** (`/cart`)
   - Add products from product listing
   - Increase/decrease quantity
   - Remove items
   - View cart summary
   - Proceed to checkout

4. **Order Tracking** (`/customer/orders`)
   - View all orders
   - Track delivery status
   - See order timeline

5. **Customer Profile** (`/customer/profile`)
   - View and edit profile information
   - Manage account settings

### Seller Features to Test

1. **Seller Dashboard** (`/seller/dashboard`)
   - View analytics cards
   - See recent orders
   - Quick action buttons

2. **Product Management** (`/seller/products`)
   - View all products
   - Add new products
   - Edit existing products
   - Delete products

3. **Order Management** (`/seller/orders`)
   - View incoming orders
   - Accept or reject orders

4. **Inventory Management** (`/seller/inventory`)
   - Track stock levels
   - View reorder information

5. **Delivery Tracking** (`/seller/deliveries`)
   - Track active deliveries
   - Update delivery status

## 🎨 Theme Toggle

- Click the theme toggle button (🌙 or ☀️) in the navbar to switch between dark and light modes
- Your preference is saved to localStorage

## 🛒 Shopping Cart Demo

1. Login as customer
2. Go to "Shop" (`/customer/products`)
3. Add items to cart by clicking "🛒 Add" button
4. Click the cart icon in navbar to view cart
5. Adjust quantities or remove items
6. Click "Proceed to Checkout" to go to checkout page

## 📦 Build for Production

To create a production-ready build:

```bash
npm run build
```

This will create a `dist` folder with optimized files.

### Preview Production Build

```bash
npm run preview
```

## 🐛 Troubleshooting

### Issue: Port 5173 Already in Use

**Solution:** Use a different port:

```bash
npm run dev -- --port 3000
```

### Issue: npm install fails

**Solution:** Clear cache and try again:

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: Module not found errors

**Solution:** Make sure you're in the correct directory:

```bash
cd my-app
npm install
npm run dev
```

### Issue: Application not displaying correctly

**Solution:** 
- Clear browser cache (Ctrl+Shift+Del)
- Hard refresh the page (Ctrl+Shift+R)
- Check browser console for errors (F12)

## 📂 Key Files to Know

- **App.jsx** - Main application component with providers
- **src/routes/index.jsx** - All route definitions
- **src/context/** - Context API setup for state management
- **src/styles/globals.css** - Global styles and CSS variables
- **src/data/products.js** - Mock product data
- **src/data/orders.js** - Mock order data

## 🔄 File Structure Overview

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Shared components (Navbar, Footer, etc.)
│   ├── customer/       # Customer-specific components
│   └── seller/         # Seller-specific components
├── pages/              # Full page components
├── layouts/            # Layout components
├── context/            # Context API setup
├── routes/             # Route configuration
├── styles/             # CSS files
├── data/               # Mock data
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## 🔐 Authentication

The application uses mock authentication. In a real application, you would:

1. Replace the mock login/register logic with actual API calls
2. Implement JWT token-based authentication
3. Store tokens securely (httpOnly cookies)
4. Add proper input validation

## 🎓 Next Steps

1. **Explore the Code**: Review the component structure and styling
2. **Customize Theme**: Modify CSS variables in `src/styles/globals.css`
3. **Add Backend**: Connect to a real backend API
4. **Deploy**: Use Vercel, Netlify, or GitHub Pages

## 📚 Useful Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint to check code |

## 📞 Need Help?

If you encounter issues:

1. Check the browser console for errors (F12)
2. Verify Node.js version (`node --version`)
3. Clear node_modules and reinstall (`rm -rf node_modules && npm install`)
4. Check the README_GAZAPP.md for more detailed documentation

## 🎉 You're All Set!

You now have GazApp running locally. Start exploring the application by:

1. Opening http://localhost:5173
2. Testing customer and seller features
3. Modifying the code and seeing live updates
4. Building new features!

Happy coding! 🚀
