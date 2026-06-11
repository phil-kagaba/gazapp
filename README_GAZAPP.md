# GazApp - Gas Delivery Web Application

A modern, full-featured React.js web application for gas delivery that connects sellers with customers. Built with React, React Router, Context API, and custom CSS.

## 🚀 Features

### Customer Features
- Browse and search gas products
- View detailed product information
- Add products to shopping cart
- Track order status in real-time
- View order history
- Manage profile and settings
- Dark/Light theme toggle
- Responsive design

### Seller Features
- Add and manage gas products
- Track incoming orders
- Manage inventory levels
- Track deliveries
- View analytics and sales statistics
- Manage profile and business information

### General Features
- Modern, intuitive UI similar to Uber Eats, Amazon, and Glovo
- Responsive design for mobile, tablet, and desktop
- Dark/Light theme support
- Real-time notifications
- Smooth animations and hover effects
- Protected routes with authentication
- State management with Context API
- Mock data for demonstration

## 📁 Project Structure

```
src/
├── components/
│   ├── common/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── CustomerSidebar.jsx
│   │   ├── SellerSidebar.jsx
│   │   ├── ProductCard.jsx
│   │   ├── Loading.jsx
│   │   └── Notification.jsx
│   ├── customer/
│   └── seller/
├── pages/
│   ├── Landing.jsx
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── CustomerDashboard.jsx
│   ├── CustomerProducts.jsx
│   ├── Cart.jsx
│   ├── OrderTracking.jsx
│   ├── CustomerProfile.jsx
│   ├── SellerDashboard.jsx
│   ├── SellerProducts.jsx
│   ├── SellerOrders.jsx
│   ├── SellerInventory.jsx
│   └── SellerDeliveries.jsx
├── layouts/
│   ├── MainLayout.jsx
│   ├── CustomerLayout.jsx
│   └── SellerLayout.jsx
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   ├── ThemeContext.jsx
│   └── AppContext.jsx
├── routes/
│   └── index.jsx
├── styles/
│   ├── globals.css
│   ├── navbar.css
│   ├── footer.css
│   ├── sidebar.css
│   ├── products.css
│   ├── cart.css
│   ├── landing.css
│   └── auth.css
├── data/
│   ├── products.js
│   └── orders.js
├── App.jsx
└── main.jsx
```

## 🎨 Color Theme

- **Primary**: `#0D6EFD` (Blue)
- **Secondary**: `#198754` (Green)
- **Accent**: `#FFC107` (Yellow)
- **Background**: `#F8F9FA` (Light Gray)
- **Text**: `#212529` (Dark)
- **Light Text**: `#6C757D` (Gray)

## 🔐 Authentication

The app includes mock authentication with three user types:
- **Customer**: Browse and purchase gas products
- **Seller**: Manage products and orders
- **Admin**: (Optional) System administration

### Sample Login Credentials

**Customer:**
- Email: any@example.com
- Password: any

**Seller:**
- Email: seller@example.com
- Password: any

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone the repository** (if applicable)
   ```bash
   cd my-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🏗️ Build & Deploy

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🔄 Context API

### AuthContext
Manages user authentication and profile information.

```javascript
const { user, userType, isAuthenticated, login, logout, register } = useAuth();
```

### CartContext
Manages shopping cart items and operations.

```javascript
const { cartItems, totalPrice, addToCart, removeFromCart, updateQuantity, clearCart } = useCart();
```

### ThemeContext
Manages dark/light theme preference.

```javascript
const { isDarkMode, toggleTheme } = useTheme();
```

### AppContext
Manages global application state like notifications and orders.

```javascript
const { notifications, addNotification, removeNotification, orders, placeOrder, updateOrderStatus } = useApp();
```

## 🎯 Pages & Routes

### Public Routes
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page

### Customer Routes (Protected)
- `/customer/dashboard` - Customer dashboard
- `/customer/products` - Product listing
- `/cart` - Shopping cart
- `/customer/orders` - Order history
- `/customer/tracking` - Order tracking
- `/customer/profile` - User profile

### Seller Routes (Protected)
- `/seller/dashboard` - Seller dashboard
- `/seller/products` - Product management
- `/seller/orders` - Order management
- `/seller/inventory` - Inventory management
- `/seller/deliveries` - Delivery tracking
- `/seller/analytics` - Sales analytics
- `/seller/profile` - Seller profile

## 🎨 Styling

The application uses external CSS files with a modern design system:

- **globals.css** - Global styles and utilities
- **navbar.css** - Navigation bar styles
- **footer.css** - Footer styles
- **sidebar.css** - Sidebar navigation styles
- **products.css** - Product card and listing styles
- **cart.css** - Shopping cart styles
- **landing.css** - Landing page styles
- **auth.css** - Authentication form styles

### CSS Features
- CSS variables for easy theming
- Flexbox and Grid layouts
- Smooth transitions and animations
- Responsive design with media queries
- Dark mode support

## 📊 Mock Data

The application includes mock data for:
- **Products**: 8 different gas cylinders with ratings and reviews
- **Orders**: Sample customer orders with tracking information
- **Inventory**: Product stock levels and reorder information
- **Deliveries**: Active and completed deliveries

## 🚀 Performance Optimizations

- Lazy loading of components
- Optimized CSS with minimal file sizes
- Efficient state management with Context API
- LocalStorage for cart and theme persistence

## 🔒 Security Considerations

For production use:
1. Implement real backend authentication
2. Use JWT tokens for session management
3. Validate all user inputs on the server
4. Implement HTTPS
5. Use environment variables for sensitive data

## 🐛 Troubleshooting

### Port Already in Use
```bash
npm run dev -- --port 3000
```

### Clear Node Modules
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run lint
npm run build
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Contributing

1. Create a feature branch (`git checkout -b feature/AmazingFeature`)
2. Commit your changes (`git commit -m 'Add AmazingFeature'`)
3. Push to the branch (`git push origin feature/AmazingFeature`)
4. Open a Pull Request

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For support and questions, please contact the development team or open an issue in the repository.

## 🎓 Learning Resources

- [React Documentation](https://react.dev)
- [React Router Documentation](https://reactrouter.com)
- [CSS Guide](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [Web Design Principles](https://www.nngroup.com/articles/)

---

**Made with ❤️ for modern gas delivery solutions**
