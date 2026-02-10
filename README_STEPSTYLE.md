# StepStyle - Premium E-Commerce Shoes Store

A production-ready, fully responsive e-commerce platform for shoes built with React.js, Tailwind CSS, and Context API. This project demonstrates real-world e-commerce functionality with a professional UI/UX design.

![Version](https://img.shields.io/badge/Version-1.0.0-blue) ![React](https://img.shields.io/badge/React-19.2-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4-06b6d4) ![Status](https://img.shields.io/badge/Status-Production%20Ready-green)

## 🌟 Features

### Core E-Commerce Features
- ✅ **Product Catalog** - Browse 18+ premium shoe products from top brands
- ✅ **Advanced Filtering** - Filter by category, brand, color, size, and price range
- ✅ **Search Functionality** - Real-time product search by name and brand
- ✅ **Product Details** - Comprehensive product pages with images, specs, and reviews
- ✅ **Dynamic Cart** - Add, remove, and update quantities with real-time calculations
- ✅ **Wishlist** - Save favorite products for later purchase
- ✅ **Checkout Flow** - Multi-step checkout with address and payment options

### User Features
- ✅ **User Authentication** - Login/Signup with form validation
- ✅ **User Profile** - View account info, orders, and saved addresses
- ✅ **Recently Viewed** - Keep track of recently viewed products
- ✅ **Order Tracking** - Order confirmation with detailed information

### UI/UX Features
- ✅ **Dark Mode** - Fully functional light/dark theme toggle
- ✅ **Fully Responsive** - Mobile-first design for all screen sizes
- ✅ **Smooth Animations** - Hover effects and page transitions
- ✅ **Sticky Navigation** - Easy access to cart, wishlist, and user menu
- ✅ **Accessibility** - ARIA labels and semantic HTML

## 🛠️ Tech Stack

- **Frontend Framework**: React.js 19.2
- **Styling**: Tailwind CSS 3.4
- **Routing**: React Router DOM v6
- **State Management**: Context API with useCallback for optimization
- **Build Tool**: Vite 7.3
- **Package Manager**: npm
- **Storage**: LocalStorage for persistence
- **CSS Processing**: PostCSS with Autoprefixer

## 📁 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Navbar.jsx       # Navigation bar with search and user menu
│   ├── Sidebar.jsx      # Filter sidebar for products
│   ├── Footer.jsx       # Footer with links and newsletter
│   ├── ProductCard.jsx  # Product card component
│   └── ScrollToTopButton.jsx # Scroll to top button
├── pages/               # Page components
│   ├── HomePage.jsx     # Landing page with hero and featured products
│   ├── ProductsPage.jsx # Product listing with filters
│   ├── ProductDetailsPage.jsx # Detailed product view
│   ├── CartPage.jsx     # Shopping cart
│   ├── WishlistPage.jsx # Saved products
│   ├── LoginPage.jsx    # User login
│   ├── SignupPage.jsx   # User registration
│   ├── CheckoutPage.jsx # Multi-step checkout
│   ├── OrderSuccessPage.jsx # Order confirmation
│   ├── ProfilePage.jsx  # User profile and orders
│   └── NotFoundPage.jsx # 404 error page
├── context/             # Global state management
│   └── AppContext.jsx   # App-wide context with cart, wishlist, auth
├── hooks/               # Custom React hooks
│   └── useApp.js        # Hook to use AppContext
├── data/                # Static data
│   └── products.js      # Product catalog data (18 products)
├── utils/               # Utility functions
│   └── helpers.js       # Helper functions for formatting, validation
├── assets/              # Images and static files
├── App.jsx              # Main app component with routing
├── App.css              # App styles
├── index.css            # Global Tailwind styles
└── main.jsx             # React entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm 8+
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Navigate to project folder**
   ```bash
   cd page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:5173`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📊 Key Pages Overview

### Home Page (`/`)
- Hero section with CTA buttons
- Featured shoe collection (6 products)
- Trending products section (6 products)
- Services section (Free delivery, Easy returns, etc.)
- Category showcase with navigation
- Customer testimonials
- Newsletter subscription
- Mega deals section

### Products Page (`/products`)
- Responsive product grid
- Left sidebar with filters:
  - Category filter (Men, Women, Kids, Sports, Casual)
  - Brand filter (Nike, Adidas, Puma, Reebok, Bata)
  - Color selection (7 colors)
  - Size selection (10 sizes)
  - Price range slider (₹0 - ₹20,000)
- Sorting options:
  - Featured (default)
  - Price: Low to High
  - Price: High to Low
  - Top Rated
  - Newest
- Real-time search integration
- Mobile-responsive sidebar with toggle
- Product count display

### Product Details Page (`/product/:id`)
- Product breadcrumb navigation
- Product image gallery with thumbnails
- Detailed specifications:
  - Product name and brand
  - Star ratings and review count
  - Price (original & discounted)
  - Material information
- Interactive selections:
  - Color selector (visual swatches)
  - Size selector (grid of available sizes)
  - Quantity adjuster
- Action buttons:
  - Add to Cart
  - Buy Now
  - Save to Wishlist
- Trust badges (100% Authentic, Secure Payment, Easy Returns)
- Delivery information and pincode check
- Customer reviews section with dummy reviews
- Related products carousel

### Shopping Cart (`/cart`)
- Cart items with:
  - Product image
  - Product name and specs
  - Individual price
  - Quantity controls (+/-)
  - Remove button
- Order Summary sidebar:
  - Subtotal
  - Delivery fee (₹150 or FREE above ₹2,000)
  - Tax (5%)
  - Total amount
  - Free delivery threshold indicator
  - Applied offers section
- Checkout button
- Continue shopping button
- Empty cart state with CTA

### Wishlist Page (`/wishlist`)
- Grid view of saved products
- Full ProductCard components
- Quick actions (add to cart, remove)
- Empty state messaging
- Link to continue shopping

### Checkout Flow (`/checkout`)
**Step 1: Contact Information**
- Name input
- Email input with validation
- Phone number input with format validation
- Form error display

**Step 2: Shipping Address**
- Full address textarea
- City input
- State input
- Pincode input with 6-digit validation
- Back and Continue buttons

**Step 3: Payment Method**
- Cash on Delivery (COD)
- UPI / Google Pay
- Credit/Debit Card
- Selected method highlight
- Order placement button

All steps feature:
- Progress indicator
- Step validation
- Error messages
- Sticky order summary sidebar
- Order total calculation

### Login Page (`/login`)
- Email and password inputs
- Form validation
- Remember me checkbox
- Forgot password link
- Social login options (UI)
- Sign up link

### Sign Up Page (`/signup`)
- Full name input
- Email input
- Phone number input
- Password input
- Confirm password input
- Terms & conditions checkbox
- Form validation
- Sign in link

### Order Success Page (`/order-success`)
- Success confirmation with order ID
- Order details grid:
  - Order ID
  - Total items
  - Payment method
  - Total amount
- Delivery address display
- Contact information
- Itemized order contents
- Next steps information
- Continue shopping and home links

### User Profile Page (`/profile`)
- User avatar with initial
- Account information display:
  - Name
  - Email
  - Phone
  - Member since date
- Quick stats:
  - Total Orders (0)
  - Total Spent (placeholder)
  - Account Status (Member)
- Edit profile button
- My Orders section (empty state)
- Saved addresses section (empty state)
- Logout button

### 404 Not Found Page
- 404 error display
- Friendly message
- Link back to home

## 💾 Data Persistence (LocalStorage)

All user data is automatically persisted:
- `user` - Current user info (name, email, phone, created date)
- `cart` - Cart items with selected color/size/quantity
- `wishlist` - Saved products
- `recentlyViewed` - Last 10 viewed products
- `darkMode` - Theme preference (true/false)
- `orders` - Order history with details

## 🎨 Design System

### Color Palette
- **Primary**: Indigo (`#4F46E5`)
- **Secondary**: Amber/Orange (`#F59E0B`)
- **Success**: Green (`#22C55E`)
- **Danger**: Red (`#EF4444`)
- **Dark Mode**: Charcoal to Black (`#1F2937` - `#030712`)
- **Light Background**: White to Gray-50

### Typography
- **Font Stack**: System fonts (robust fallbacks)
- **Responsive Sizing**: Mobile-optimized typography
- **Font Weights**: 400 (regular), 600 (bold), 700 (heavy)

### Spacing System
- Based on Tailwind's 8px grid
- Consistent padding/margins across components
- Responsive spacing adjustments for mobile

### Components
- Buttons: Primary, Secondary, Danger states
- Input fields: Basic, Error states, Dark mode
- Cards: Product cards, Review cards, Info cards
- Badges: Discount, Stock status, Ratings
- Modals/Overlays: Filter sidebar, Mini cart

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 640px (sm breakpoint)
- **Tablet**: 641px - 1024px (md breakpoint)
- **Desktop**: 1025px - 1280px (lg to xl breakpoints)
- **Large Desktop**: 1281px+ (2xl+ breakpoints)

Mobile-first CSS ensures optimal performance on all devices.

## 🔒 Security & Validation

### Input Validation
- Email format validation (RFC compliant regex)
- Phone number validation (10 digits)
- Pincode validation (6 digits for India)
- Password strength (minimum 6 characters)
- Password confirmation matching

### Data Protection
- No sensitive password storage in localStorage
- Client-side XSS protection via React's built-in escaping
- Proper error handling without exposing system details

### Authentication
- Simulated JWT-like user object storage
- Session management with logout
- Profile page gated access

## 🎯 Sample Product Data

18 sample products across 5 brands:

**Nike** (4 products)
- Air Force 1 (₹8,999 - ₹10,999)
- Air Max 90 (₹10,999 - ₹13,999)
- Revolution 6 (₹4,999 - ₹6,999)
- Court Legacy (₹6,999 - ₹8,999)

**Adidas** (4 products)
- Stan Smith (₹7,999 - ₹9,999)
- Ultraboost 22 (₹14,999 - ₹18,999)
- Campus (₹6,999 - ₹8,999)
- NMD R1 (₹9,999 - ₹12,999)

**Puma** (3 products)
- RS-X (₹7,499 - ₹9,499)
- Future Rider (₹5,999 - ₹7,999)
- Cali Star (₹5,999 - ₹7,999)

**Reebok** (3 products)
- Classic Leather (₹6,499 - ₹8,499)
- Nano X1 (₹11,999 - ₹14,999)
- Forever Floatride (₹9,999 - ₹12,999)

**Bata** (2 products)
- Power (₹2,999 - ₹4,499)
- School Canvas (₹1,999 - ₹2,999)

**Women/Kids/Sports** (2 products)
- Nike Court Borough Low - Women (₹5,999 - ₹7,999)
- Nike Revolution Kids (₹2,999 - ₹3,999)

Each product includes:
- Multiple color options
- Available sizes
- Original pricing with discounts
- 4-5 star ratings
- Review counts (800+)
- Material specifications
- Stock status

## 🔄 Context API Structure

### AppContext provides:

```javascript
{
  // Authentication
  user,              // Current user object or null
  login(userData),   // Login function
  logout(),          // Logout function
  signup(userData),  // Signup function

  // Cart Management
  cart,                          // Array of cart items
  addToCart(product),            // Add product to cart
  removeFromCart(productId),     // Remove from cart
  updateCartQuantity(id, qty),   // Update quantity
  clearCart(),                   // Clear all items
  cartCount,                     // Total items in cart
  cartTotal,                     // Sum of all item prices

  // Wishlist Management
  wishlist,                      // Array of wishlist items
  addToWishlist(product),        // Toggle wishlist status
  removeFromWishlist(productId), // Remove from wishlist
  isInWishlist(productId),       // Check if in wishlist
  wishlistCount,                 // Total wishlist items

  // Theme
  isDarkMode,        // Current theme state
  toggleDarkMode(),  // Toggle dark mode

  // Search
  searchQuery,       // Current search query
  setSearchQuery(),  // Set search query

  // Recently Viewed
  recentlyViewed,                // Array of last 10 products
  addToRecentlyViewed(product),  // Add to recently viewed
}
```

## 🧩 Key Components

### Navbar Component
- Sticky header with top banner
- Logo with brand name
- Search bar with submit
- Dark mode toggle
- User authentication menu
- Cart icon with item count badge
- Wishlist icon with count badge
- Mini cart dropdown display
- Mobile hamburger menu
- Responsive mobile search
- Logout functionality

### Sidebar Component
- Filter panel with all options
- Category radio buttons
- Brand filter
- Color picker with visual swatches
- Size selector grid
- Price range dual slider
- Reset filters button
- Smooth open/close animation
- Mobile overlay with close button
- Auto-collapse on mobile

### Product Card Component
- Product image with hover zoom effect
- Discount percentage badge
- Wishlist toggle button (heart icon)
- Stock status indicator
- Brand label
- Product name (truncated)
- Color and size count
- Star rating display
- Review count
- Price comparison (original vs current)
- Add to cart button with disabled state
- Hover animations

### Footer Component
- Multi-column layout
- About section with social links
- Shop categories links
- Support and help links
- Newsletter subscription form
- Service badges (delivery, returns, payment, support)
- Trust badges
- Legal links (privacy, terms, accessibility)
- Copyright information
- Dark mode styling

### ScrollToTopButton Component
- Appears after 300px scroll
- Smooth scroll animation
- Fixed positioning
- Hover effects
- Accessible button

## 📈 Performance Features

- **Optimized Renders**: useCallback hooks prevent unnecessary re-renders
- **Efficient State**: Context API for global state (lighter than Redux)
- **LocalStorage Caching**: Instant data load on page refresh
- **Lazy Image Loading**: Browser-native lazy loading
- **CSS Optimization**: Tailwind purge for production
- **Code Splitting**: React Router enables route-based code split
- **Smooth Scrolling**: CSS smooth-scroll behavior

## 🧪 Testing Scenarios

### Cart Flow
1. Browse products
2. Add multiple items with different colors/sizes
3. View mini cart dropdown
4. Go to full cart page
5. Update quantities
6. Check free delivery threshold
7. Remove items
8. Proceed to checkout
9. Complete multi-step checkout
10. View order success

### Wishlist Flow
1. Add products to wishlist from product cards
2. Add from product details page
3. View wishlist page
4. Toggle wishlist status
5. Remove from wishlist
6. Move to cart from wishlist

### Authentication Flow
1. Sign up with new account
2. Verify form validation
3. Login with credentials
4. Access profile page
5. View account info
6. Logout and return to home

### Search & Filter Flow
1. Search for brand name (Nike)
2. Search for product name (Air Force)
3. Apply category filter
4. Apply brand filter
5. Apply color filter
6. Apply size filter
7. Use price range slider
8. Sort by different options
9. Reset all filters
10. View filtered results count

### Dark Mode
1. Toggle dark mode from navbar
2. Verify all pages switch themes
3. Refresh page to verify persistence
4. Check contrasts and readability
5. Test on different screen sizes

## 🏗️ Building & Deployment

### Local Build
```bash
npm run build
```

Creates optimized production build in `dist/` folder

### Preview Build Locally
```bash
npm run preview
```

Serves production build on http://localhost:4173

### Deploy Options
- **Vercel** (Recommended): Zero-config deployment
- **Netlify**: Drag & drop deployment
- **GitHub Pages**: Static hosting
- **AWS Amplify**: Full-stack hosting
- **Traditional Hosting**: Upload `dist/` folder via FTP/SSH

## 📚 Code Quality

- **Functional Components**: All React components use modern hooks
- **Clean Code**: Clear naming, proper file organization
- **Comments**: Key functions and sections documented
- **Error Handling**: Try-catch blocks and validation
- **Accessibility**: ARIA labels, semantic HTML, keyboard navigation
- **DRY Principle**: Reusable components and utilities

## 🚀 Future Enhancements

- [ ] Backend API integration
- [ ] Real payment gateway (Stripe, Razorpay, PayPal)
- [ ] JWT authentication
- [ ] Admin dashboard for product management
- [ ] Email notifications (SendGrid/Mailgun)
- [ ] User-generated reviews and ratings
- [ ] Advanced analytics
- [ ] Internationalization (i18n)
- [ ] Progressive Web App (PWA) features
- [ ] Performance metrics and monitoring
- [ ] CI/CD pipeline setup
- [ ] Automated testing (Jest, React Testing Library)

## 🐛 Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 5174
```

### Dependencies installation fails
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Dark mode not persisting
Check browser's localStorage settings are enabled

### Images not loading
Verify internet connection for Unsplash image URLs

## 📞 Support

For questions or suggestions, consider:
- Checking the README and code comments
- Reviewing the project structure
- Testing with the provided sample data
- Examining the Context API implementation

## 🎓 Learning Resources

This project demonstrates:
- React functional components and hooks
- React Context API for state management
- React Router for client-side routing
- Tailwind CSS for utility-first styling
- LocalStorage for data persistence
- Form validation and handling
- Responsive design patterns
- Component composition
- Custom hooks development

## 📝 License

Created for educational and portfolio demonstration purposes.

---

**Made with ❤️ using React + Tailwind CSS**

**Ready for production. Ready for interviews. Ready to impress! 🚀**
