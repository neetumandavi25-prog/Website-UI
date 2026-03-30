# Blinkit - Grocery Delivery Website UI

A modern, responsive grocery delivery website UI inspired by Blinkit, featuring a complete shopping experience with product browsing, category filtering, search functionality, and an interactive shopping cart with real product images.

## 🚀 Features

### Core Functionality
- **Product Catalog**: Browse through 40+ products across multiple categories with real product images
- **Category Navigation**: Horizontal category bar with icons for quick navigation
- **Category Filtering**: Filter products by Fruits, Vegetables, Dairy, Snacks, Beverages, Bakery, and Personal Care
- **Search Functionality**: Real-time search across product names and categories
- **Shopping Cart**: 
  - Add/remove products
  - Adjust quantities
  - View cart total
  - Persistent cart state
- **Responsive Design**: Fully responsive layout for desktop, tablet, and mobile devices

### UI Components
- **Top Banner**: Promotional banner with discount code
- **Header**: Logo, location selector, search bar, login button, and cart
- **Category Navigation**: Horizontal scrollable category bar with icons
- **Hero Banner**: Attractive banner with call-to-action
- **Promotional Banners**: Grid of promotional cards highlighting deals
- **Products Grid**: Product cards with real images, prices, and add-to-cart functionality
- **Cart Sidebar**: Slide-out cart with item management and product images
- **Footer**: Links, social media icons, app download buttons, and copyright information

### Interactive Elements
- Smooth animations and transitions
- Hover effects on buttons and cards
- Visual feedback when adding items to cart
- Bouncing hero emoji animation
- Fade-in animations for products and categories
- Image zoom effect on product hover

## 📁 Project Structure

```
Website UI/
├── index.html          # Main HTML structure
├── style.css           # Styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Dynamic functionality and state management
- **Font Awesome**: Icon library for UI elements
- **Google Fonts**: Inter font family for modern typography
- **Unsplash**: High-quality product images

## 📦 Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for loading product images from Unsplash)
- No additional dependencies required

### Running the Project

1. **Clone or Download** the project files to your local machine

2. **Open the Project**:
   - Navigate to the project directory
   - Open `index.html` in your web browser
   
   **Or use a local server** (recommended):
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. **Access the Website**:
   - If using a local server: Open `http://localhost:8000` in your browser
   - If opening directly: Double-click `index.html`

## 🎯 Usage Guide

### Browsing Products
1. View all products in the "Popular Products" section
2. Scroll through the grid to see available items with real product images
3. Each product shows name, weight, price, and original price
4. Hover over product cards to see image zoom effect

### Filtering Products
1. **Using Category Navigation**: Click on category icons in the horizontal bar to filter products
2. **Using Filter Buttons**: Click on filter buttons (All, Fruits, Vegetables, Dairy, Snacks) to filter products
3. The active filter is highlighted in green

### Searching Products
1. Type in the search bar at the top
2. Products are filtered in real-time as you type
3. Search works across product names and categories

### Managing Cart
1. **Add to Cart**: Click the "Add to Cart" button on any product
2. **View Cart**: Click the cart icon in the header
3. **Adjust Quantity**: Use the +/- buttons in the cart
4. **Remove Item**: Click the trash icon to remove an item
5. **Checkout**: Click "Proceed to Checkout" to complete your order

### Navigation
- Click "Shop Now" in the hero banner to scroll to products
- Click on promotional banners to scroll to products
- Click the logo to refresh the page
- Use the footer links for additional information

## 🎨 Design System

### Color Palette
- **Primary Green**: `#0c831f` - Main brand color
- **Secondary Yellow**: `#f7c600` - Accent color
- **Background**: `#f8f8f8` - Light gray background
- **Text Dark**: `#333` - Primary text color
- **Text Light**: `#666` - Secondary text color
- **White**: `#fff` - Card backgrounds

### Typography
- **Font Family**: Inter, Segoe UI, Tahoma, Geneva, Verdana, sans-serif
- **Headings**: Bold, 28px-42px
- **Body Text**: Regular, 14px-18px
- **Small Text**: 12px

### Spacing
- **Container Max Width**: 1400px
- **Grid Gap**: 20px
- **Section Padding**: 40px 20px
- **Card Padding**: 15px-20px

## 📱 Responsive Breakpoints

### Desktop (1024px+)
- Full header with all elements visible
- Multi-column product grid
- Side-by-side hero banner
- Horizontal category navigation

### Tablet (768px - 1024px)
- Header wraps on smaller screens
- Search bar takes full width
- Hero banner stacks vertically
- Cart sidebar takes full width
- Category navigation scrolls horizontally

### Mobile (480px - 768px)
- Simplified header (location and login hidden)
- 2-column product grid
- Smaller product cards
- Full-width cart sidebar
- Compact category navigation

### Small Mobile (< 480px)
- Compact product cards
- Smaller fonts and icons
- Optimized touch targets
- Single column promotional banners

## 🔧 Customization

### Adding New Products
Edit the `products` array in `script.js`:
```javascript
const products = [
    {
        id: 41,
        name: "New Product",
        weight: "500 g",
        price: 100,
        originalPrice: 120,
        category: "fruits",
        image: "https://images.unsplash.com/photo-xxxxx?w=300&h=300&fit=crop"
    },
    // ... more products
];
```

### Adding New Categories
1. Add to the `products` array with the new category name
2. Add a category navigation item in `index.html`:
```html
<div class="category-nav-item" data-category="new-category">
    <span class="category-emoji">🆕</span>
    <span>New Category</span>
</div>
```
3. Add a filter button in `index.html`:
```html
<button class="filter-btn" data-category="new-category">New Category</button>
```

### Changing Product Images
Update the `image` property in the `products` array with a new image URL:
```javascript
image: "https://images.unsplash.com/photo-xxxxx?w=300&h=300&fit=crop"
```

### Changing Colors
Modify the CSS variables in `style.css`:
```css
/* Primary color */
.login-btn { background-color: #0c831f; }

/* Secondary color */
.shop-now-btn { background-color: #f7c600; }
```

### Modifying Layout
Adjust grid columns in `style.css`:
```css
.products-grid {
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
}
```

## 🐛 Troubleshooting

### Products Not Displaying
- Check browser console for JavaScript errors
- Ensure `script.js` is properly linked in `index.html`
- Verify all files are in the same directory

### Images Not Loading
- Check your internet connection
- Verify Unsplash URLs are accessible
- Check browser console for CORS errors

### Cart Not Working
- Clear browser cache and reload
- Check if JavaScript is enabled
- Verify no console errors

### Styling Issues
- Ensure `style.css` is properly linked
- Check for CSS conflicts
- Verify Font Awesome CDN is accessible

### Search Not Working
- Check if search input has correct ID (`searchInput`)
- Verify JavaScript event listeners are attached
- Check browser console for errors

### Category Navigation Not Working
- Verify category navigation items have correct `data-category` attributes
- Check if JavaScript event listeners are attached
- Ensure category names match product categories

## 📄 License

This project is open source and available for personal and commercial use.

## 👨‍💻 Author

Created as a modern grocery delivery website UI demonstration.

## 🙏 Acknowledgments

- Inspired by Blinkit grocery delivery platform
- Icons provided by Font Awesome
- Design patterns from modern e-commerce websites
- Typography using Google Fonts (Inter)
- Product images from Unsplash

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the browser console for errors
3. Ensure all files are properly loaded

---

**Note**: This is a UI demonstration project. For a production environment, you would need to:
- Implement a backend server
- Add user authentication
- Integrate payment gateway
- Add database for products and orders
- Implement real-time inventory management
- Add order tracking functionality
- Implement user reviews and ratings
- Host product images on your own server
