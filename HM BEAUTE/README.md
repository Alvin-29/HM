# HM BEAUTE - Responsive Online Store Homepage

A modern, minimalist beauty e-commerce website with responsive design, interactive dropdowns, search functionality, and cart management.

## 📁 Files Included

- **index.html** - Main HTML structure with navbar, hero section, and featured products
- **styles.css** - Complete responsive styling (mobile, tablet, desktop)
- **script.js** - JavaScript functionality for interactivity
- **hero-background.jpg** - Hero section background image (add your image with this name)
- **README.md** - This file

## 🎨 Design Features

### Color Palette
- Primary: Soft Brown (#A67C52)
- Secondary: Light Beige (#f9f7f4)
- Text: Dark Gray (#333)
- Accents: White (#fff)

### Sections Included
1. **Sticky Navbar** - With logo, navigation menu, search, account, and cart
2. **Hero Section** - Full-width image with overlay text and CTA button
3. **Featured Products** - Grid layout with sample products
4. **Footer** - Links and company info
5. **Responsive Design** - Mobile-first approach for all screen sizes

## 🔧 How to Set Up

### Option 1: Using VS Code Live Server (Recommended)

1. **Add Your Hero Image**
   - Take your beauty models image and save it as `hero-background.jpg`
   - Place it in the same folder as `index.html`
   - The image will automatically display in the hero section

2. **Open the Project in VS Code**
   - Open the folder `HM BEAUTE` in VS Code
   - You should see all three files: `index.html`, `styles.css`, `script.js`

3. **Install Live Server Extension** (if not already installed)
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Click "Install" (by Ritwick Dey)

4. **Start Live Server**
   - Right-click on `index.html`
   - Select "Open with Live Server"
   - Your website will open in the browser automatically!

5. **Edit and Watch Changes**
   - Any changes to HTML, CSS, or JS will automatically refresh in the browser

### Option 2: Manual Browser Opening

1. Right-click `index.html` → "Open with" → Choose your browser
2. The page will open, but you'll need to refresh manually after edits

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## ✨ Interactive Features

### Navbar Dropdowns
- **SHOP** - Product categories (Skincare, Makeup, Body Care, Fragrance)
- **SERVICES** - Shipping info, returns, consultations, samples
- **ABOUT** - Company description, email, phone, social media links
- **SEARCH** - Type to search products dynamically from sample database
- **ACCOUNT** - Placeholder for account page
- **CART** - Shows items added with a counter badge

### Hover Effects
- Navbar buttons highlight on hover
- Product cards lift up on hover
- Buttons change color and animate on hover
- Smooth transitions throughout

### Search Functionality
1. Click the SEARCH button in navbar
2. Type a product name (try: "Serum", "Moisturizer", "Oil", "Sunscreen")
3. Results show product name and price
4. Click any result to add to cart

### Add to Cart
- Click "Add to Cart" on any product
- Button changes to "Added!" briefly
- Cart counter updates automatically
- Click cart icon to see all items in your cart

### Keyboard Shortcuts
- Press **C** - View cart contents
- Press **S** - Focus on search bar

## 🎯 Customize Content

### Change Logo Text
In `index.html`, find the logo section and modify:
```html
<div class="logo-text">HM<br><span>BEAUTE</span></div>
```

### Add More Products
In `script.js`, add to the `products` array:
```javascript
{ id: 9, name: 'Your Product Name', price: '$XX.00', category: 'category' }
```

### Change Hero Text
In `index.html`, modify:
```html
<h1 class="hero-title">ESSENTIAL<br>CARE</h1>
<p class="hero-subtitle">BEAUTY THAT LISTENS</p>
```

### Update Colors
In `styles.css`, change the color variables:
```css
background-color: #A67C52; /* Change this to your color */
```

### Add Dropdown Links
In `index.html`, find dropdown sections and add your own links:
```html
<a href="your-page.html">Your Link Text</a>
```

## 📸 Image Requirements

- **Hero Background**: 1920x600px recommended (will scale responsively)
- **Aspect Ratio**: Any ratio works, but 3:1 (width:height) works best
- **File Format**: JPG, PNG, or WebP
- **File Size**: Keep under 2MB for fast loading

### To Replace Hero Image
1. Export/save your beauty models image as `hero-background.jpg`
2. Place in the same folder as `index.html`
3. Refresh the browser - it will automatically appear!

## 🔗 File Structure

```
HM BEAUTE/
├── index.html                 (Main page structure)
├── styles.css                (All styling)
├── script.js                 (All functionality)
├── hero-background.jpg       (Your hero image - add this!)
└── README.md                 (This file)
```

## 🌐 Browser Compatibility

✅ Chrome (latest)
✅ Firefox (latest)
✅ Safari (latest)
✅ Edge (latest)
✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🎓 Code Sections

### HTML Structure
- Semantic HTML5 with proper sections
- Accessibility attributes (alt text, titles)
- Font Awesome icons for visual elements

### CSS Organization
- Mobile-first responsive design
- CSS Grid and Flexbox layouts
- CSS animations and transitions
- Media queries for all screen sizes
- CSS custom properties ready to use

### JavaScript Features
- Event listeners for interactivity
- Debounced search functionality
- Dynamic cart management
- Smooth scroll behavior
- Keyboard shortcuts
- Console easter egg

## 💡 Tips for Further Customization

1. **Add More Pages**: Create new HTML files (shop.html, about.html, etc.)
2. **Connect Dropdowns**: Update href links to point to real pages
3. **E-commerce Integration**: Connect to Shopify, WooCommerce, or custom backend
4. **Animations**: Add CSS animations or use libraries like AOS.js
5. **Database**: Replace sample products with real product data

## 🚀 Deployment

To publish online:
1. Use **Netlify** (drag & drop your folder)
2. Use **Vercel** (simple GitHub integration)
3. Use **GitHub Pages** (free static hosting)
4. Use traditional hosting (upload files via FTP)

## 📞 Support

If you encounter issues:
1. Make sure `hero-background.jpg` is in the same folder
2. Check browser console (F12) for any errors
3. Clear browser cache and refresh (Ctrl+Shift+Delete)
4. Ensure all files are saved before refreshing

## ✅ Testing Checklist

- [ ] All navbar dropdowns appear on hover
- [ ] Search functionality returns product results
- [ ] Add to cart works and updates counter
- [ ] Responsive on mobile (use F12 device emulation)
- [ ] Links in About dropdown work (email, phone)
- [ ] Hero image displays correctly
- [ ] Buttons have hover effects
- [ ] Cart icon shows item count

## 🎉 You're Ready!

Your HM BEAUTE homepage is complete and ready to customize. Enjoy building your beauty brand!

---

**Made with ❤️ for HM BEAUTE**
*Beauty that listens.*
