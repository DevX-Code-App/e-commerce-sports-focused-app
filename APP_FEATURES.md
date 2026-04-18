# SportStore - E-Commerce Sports App

A comprehensive sports-focused e-commerce mobile application built with React Native, Expo, and TypeScript.

## Features

### 🏠 Home Screen
- **Search Functionality**: Search products by name or brand
- **Category Filtering**: Filter products by 9 sport categories
- **Featured Products**: Highlighted bestsellers section
- **Product Grid**: Clean, responsive grid layout with product cards
- **Product Information**: Display name, brand, price, ratings, and reviews
- **Stock Status**: Visual indicators for out-of-stock items

### 📂 Categories Screen
- **Sport Categories**: 9 categories with custom icons and colors:
  - 🏃 Running
  - ⚽ Football
  - 🏀 Basketball
  - 🎾 Tennis
  - 🏋️ Gym
  - 🚴 Cycling
  - 🏊 Swimming
  - 🧘 Yoga
  - ⛰️ Outdoor
- **Category Stats**: Item counts per category
- **Popular Brands**: Quick access to brand collections
- **Store Statistics**: Total products, categories, and bestsellers

### 🛍️ Product Details
- **Large Product Display**: Emoji-based product visualization
- **Full Product Information**: 
  - Brand and category
  - Detailed description
  - Star ratings with review counts
  - Price display
  - Stock status
- **Customization Options**:
  - Size selection (for applicable products)
  - Color selection (for applicable products)
  - Quantity selector
- **Add to Cart**: With validation for size/color selection
- **Product Tags**: Special badges (bestseller, premium, etc.)
- **Back Navigation**: Easy return to previous screen

### 🛒 Shopping Cart
- **Cart Management**:
  - Add/remove items
  - Update quantities
  - View selected variants (size, color)
- **Order Summary**:
  - Subtotal calculation
  - Free shipping
  - Tax estimation (8%)
  - Total calculation
- **Item Display**:
  - Product images (emoji)
  - Brand and name
  - Selected variants
  - Individual and total prices
- **Checkout Process**: Simple checkout flow with confirmation
- **Empty State**: Friendly message with call-to-action

### 👤 Profile Screen
- **User Information**: Profile display with avatar
- **Quick Stats**:
  - Order count
  - Wishlist items
  - Reviews written
- **Order History**:
  - Order ID and date
  - Status tracking (Pending, Processing, Shipped, Delivered)
  - Order totals
  - Track order functionality
- **Settings Menu**:
  - Edit Profile
  - Shipping Addresses
  - Payment Methods
  - Notifications
  - Wishlist
  - My Reviews
- **Support Section**:
  - Help Center
  - Contact Us
  - About
- **Logout Functionality**

## Product Catalog

### 27 Premium Sports Products Across Categories

**Running** (3 products)
- Air Zoom Pegasus - $129.99
- Ultraboost 23 - $189.99
- Fresh Foam 1080 - $159.99

**Football** (3 products)
- Mercurial Vapor - $249.99
- Predator Accuracy - $229.99
- Professional Match Ball - $149.99

**Basketball** (3 products)
- Air Jordan XXXVIII - $199.99
- Dame 8 - $119.99
- All Court Basketball - $29.99

**Tennis** (3 products)
- Court Zoom Pro - $139.99
- Pro Staff 97 - $249.99
- Championship Balls - $14.99

**Gym** (3 products)
- Metcon 9 - $149.99
- Adjustable Dumbbell Set - $299.99
- Resistance Band Set - $39.99

**Cycling** (3 products)
- Road Cycling Shoes - $179.99
- Aero Road Helmet - $249.99
- Cycling Jersey Pro - $89.99

**Swimming** (3 products)
- Competition Goggles - $34.99
- Tech Suit Racing - $449.99
- Training Fins - $44.99

**Yoga** (3 products)
- Premium Yoga Mat - $79.99
- Yoga Block Set - $24.99
- Yoga Leggings Pro - $98.99

**Outdoor** (3 products)
- Trail Running Shoes - $139.99
- Hydration Pack - $89.99
- Trekking Poles - $69.99

## Technical Features

### Architecture
- **TypeScript**: Fully typed codebase for better development experience
- **Context API**: State management for shopping cart
- **React Navigation**: Tab and stack navigation
- **Component-Based**: Reusable, modular components

### User Experience
- **Responsive Design**: Optimized for all screen sizes
- **Smooth Animations**: React Native Gesture Handler integration
- **Error Handling**: Alerts for validation and confirmations
- **Loading States**: Proper feedback for user actions
- **Empty States**: Helpful messages when no data is available

### Data Management
- **Local State**: Cart persists during session
- **Product Database**: Rich product catalog with detailed information
- **Type Safety**: TypeScript interfaces for all data structures

### UI/UX Highlights
- Clean, modern design
- Consistent color scheme (iOS blue - #007AFF)
- Emoji-based product imagery for universal appeal
- Shadow effects and elevation for depth
- Rounded corners for modern feel
- Badge notifications for cart items
- Status indicators with color coding

## Navigation Structure

```
App
├── Home Tab
│   ├── Home Screen (Product listing)
│   └── Product Detail Screen
├── Categories Tab
│   └── Categories Screen
├── Cart Tab
│   └── Cart Screen
└── Profile Tab
    └── Profile Screen
```

## State Management

### Cart Context
- Add to cart with variants
- Remove from cart
- Update quantities
- Get total items count
- Get total price
- Clear cart

## Future Enhancement Ideas

1. **User Authentication**: Login/signup functionality
2. **Wishlist**: Save favorite products
3. **Payment Integration**: Stripe/PayPal integration
4. **Order Tracking**: Real-time order status updates
5. **Product Reviews**: User-generated ratings and reviews
6. **Search History**: Save and display recent searches
7. **Notifications**: Push notifications for orders and deals
8. **Filters**: Advanced filtering (price range, brand, ratings)
9. **Sorting**: Sort by price, popularity, rating
10. **Related Products**: Product recommendations
11. **Image Gallery**: Multiple product images
12. **Size Guide**: Interactive sizing charts
13. **Inventory Management**: Real-time stock updates
14. **Discount Codes**: Promo code functionality
15. **Social Sharing**: Share products with friends

## Brand Coverage

- Nike
- Adidas
- New Balance
- Wilson
- Spalding
- Shimano
- Giro
- Castelli
- Speedo
- Arena
- Finis
- Manduka
- Gaiam
- Lululemon
- Salomon
- CamelBak
- Black Diamond
- Bowflex
- Fit Simplify

## App Stats

- 27 Products
- 9 Categories
- 19 Brands
- Multiple Size Options
- Multiple Color Variants
- 4 Order Statuses
