/* ============================================
   HM BEAUTE - JAVASCRIPT FUNCTIONALITY
   ============================================
   File: script.js
   Description: Handles all interactive features including cart management, 
   search functionality, dropdown menus, and user interactions
   ============================================ */

// ============================================
// PRODUCTS DATABASE
// ============================================

// Array containing all available products with their details
// Each product has: id, name, price, and category for filtering
const products = [
    { id: 1, name: 'Hydrating Serum', price: '$45.00', category: 'skincare' },
    { id: 2, name: 'Luminous Moisturizer', price: '$52.00', category: 'skincare' },
    { id: 3, name: 'Cleansing Oil', price: '$38.00', category: 'skincare' },
    { id: 4, name: 'SPF 50 Sunscreen', price: '$40.00', category: 'skincare' },
    { id: 5, name: 'Makeup Primer', price: '$35.00', category: 'makeup' },
    { id: 6, name: 'Foundation Pro', price: '$48.00', category: 'makeup' },
    { id: 7, name: 'Body Lotion', price: '$32.00', category: 'bodycare' },
];

// ============================================
// CART STORAGE
// ============================================

// Global array that stores all items added to the shopping cart
// Each cart item contains the product name and price
let cart = [];

// ============================================
// ADD TO CART FUNCTIONALITY
// ============================================

// Attach click event listeners to all "Add to Cart" buttons
// When clicked, adds the product to the cart array
document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Extract product name from the product card heading
        const productName = this.parentElement.querySelector('h3').textContent;
        
        // Extract product price from the price element
        const productPrice = this.parentElement.querySelector('.price').textContent;
        
        // Add product object to cart array
        cart.push({ name: productName, price: productPrice });
        
        // Update the cart counter badge
        updateCartCount();
        
        // Show visual feedback - change button text and color to indicate success
        this.textContent = 'Added!';
        
        // Reset button after brief delay
        setTimeout(() => {
            this.textContent = 'Add to Cart';
            this.style.backgroundColor = '#A67C52';
        }, 1500);
    });
});

// ============================================
// SHOP BUTTON: NAVIGATE TO HOMEPAGE
// ============================================
// Ensure clicking the 'SHOP' nav button always returns the user to the homepage
;(function enableShopToHome() {
    try {
        const navButtons = Array.from(document.querySelectorAll('.nav-item .nav-link'));
        const shopBtn = navButtons.find(btn => btn.textContent && btn.textContent.toUpperCase().includes('SHOP'));
        if (shopBtn) {
            shopBtn.addEventListener('click', function (e) {
                // Navigate to homepage regardless of current page
                window.location.href = 'index.html';
            });
        }
    } catch (err) {
        console.warn('Shop-to-home handler could not be initialized.', err);
    }
})();

// ============================================
// UPDATE CART COUNTER
// ============================================

// Updates the cart badge number to reflect current cart quantity
// Also adds a scale animation for visual feedback
function updateCartCount() {
    // Get the cart counter badge element in the navbar
    const cartCountElement = document.getElementById('cartCount');
    
    // Update the badge text to show current number of items in cart
    cartCountElement.textContent = cart.length;
    
    // Add scale animation to make the update more noticeable
    cartCountElement.style.transform = 'scale(1.3)';
    
    // Reset animation after brief delay
    setTimeout(() => {
        cartCountElement.style.transform = 'scale(1)';
    }, 300);
}

// ============================================
// SEARCH FUNCTIONALITY
// ============================================
// Get references to search input field and results display container
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

// Variable to store timeout ID for debouncing search requests
let searchTimeout;

// Add event listener to search input field
if (searchInput) {
    searchInput.addEventListener('input', function () {
        // Clear any pending search timeout
        clearTimeout(searchTimeout);
        
        // Get search query and convert to lowercase for case-insensitive search
        const query = this.value.toLowerCase().trim();
        
        // Clear results if search box is empty
        if (query.length === 0) {
            searchResults.innerHTML = '';
            return;
        }
        
        // Debounce search - wait 300ms after user stops typing before searching
        // This improves performance by reducing number of searches
        searchTimeout = setTimeout(() => {
            // Filter products array to find matches based on product name
            const results = products.filter((product) =>
                product.name.toLowerCase().includes(query)
            );
            
            // Display "No products found" message if search returns empty
            if (results.length === 0) {
                searchResults.innerHTML = '<p style="color: #fff; padding: 1rem 0; text-align: center;">No products found</p>';
            } else {
                // Generate HTML for each search result
                // Each result is clickable and calls addSearchResult() when clicked
                searchResults.innerHTML = results
                    .map((product) => 
                        `<div class="search-result-item" onclick="addSearchResult('${product.name}', '${product.price}')" style="cursor: pointer; padding: 0.5rem; color: #fff; border-bottom: 1px solid #555;">
                            ${product.name} - ${product.price}
                        </div>`
                    )
                    .join('');
            }
        }, 300);
    });
}
//    ============================================
// ADD SEARCHED PRODUCT TO CART
// ============================================

// Function called when user clicks on a search result
// Adds the selected product to the shopping cart
function addSearchResult(productName, productPrice) {
    // Add the product to the cart array
    cart.push({ name: productName, price: productPrice });
    
    // Update the cart counter badge
    updateCartCount();
    
    // Clear the search input field
    searchInput.value = '';
    
    // Display success message in search results area
    searchResults.innerHTML = '<p style="color: #fff; padding: 1rem 0; text-align: center; font-weight: 600;">Added to cart!</p>';
    
    // Clear success message after 1.5 seconds
    setTimeout(() => {
        searchResults.innerHTML = '';
    }, 1500);
}

// ============================================
// DROPDOWN MENU INTERACTIONS
// ============================================
// Get all navigation menu items that have dropdowns
const navItems = document.querySelectorAll('.nav-item');

// Add hover event listeners to each nav item
navItems.forEach((item) => {
    // Get the dropdown menu element within this nav item
    const dropdownMenu = item.querySelector('.dropdown-menu');
    
    // Show dropdown menu when mouse enters the nav item
    item.addEventListener('mouseenter', function () {
        if (dropdownMenu) {
            // Set opacity to visible and visibility to visible
            dropdownMenu.style.opacity = '1';
            dropdownMenu.style.visibility = 'visible';
        }
    });
    
    // Hide dropdown menu when mouse leaves the nav item
    item.addEventListener('mouseleave', function () {
        if (dropdownMenu) {
            // Set opacity to hidden and visibility to hidden
            dropdownMenu.style.opacity = '0';
            dropdownMenu.style.visibility = 'hidden';
        }
    });
});

// ============================================
// CATEGORY NAVIGATION
// ============================================

// Find all anchor links that have hash references (#)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    // Add click event listener to each anchor link
    anchor.addEventListener('click', function (e) {
        // Get the href attribute value (e.g., "#skincare")
        const href = this.getAttribute('href');
        
        // Check if this is a category link or placeholder
        if (href === '#' || href === '#skincare' || href === '#makeup' || 
            href === '#bodycare' || href === '#fragrance') {
            
            // Prevent default link behavior
            e.preventDefault();
            
            // Show navigation alert for non-placeholder links
            if (href !== '#') {
                alert(`Navigating to ${href.replace('#', '').toUpperCase()} section...`);
            }
        }
    });
});

// ============================================
// ACCOUNT ICON FUNCTIONALITY
// ============================================

// Get the account icon/link from the navbar
const accountIcon = document.querySelector('.nav-icon[title="Account"]');

// Add click event listener to account icon
if (accountIcon) {
    accountIcon.addEventListener('click', function (e) {
        // Prevent default link behavior
        e.preventDefault();
        
        // Show placeholder message (in real app, would navigate to account page)
        alert('Account page - Coming soon!');
    });
}
// Get the shopping cart icon from the navbar
const cartIcon = document.querySelector('.cart-icon');

// Add click event listener to cart icon
if (cartIcon) {
    cartIcon.addEventListener('click', function (e) {
        // Prevent default link behavior
        e.preventDefault();
        
        // Check if cart is empty
        if (cart.length === 0) {
            // Show message if no items in cart
            alert('Your cart is empty.\n\nAdd products to get started!');
        } else {
            // Build cart summary string
            let cartSummary = 'CART SUMMARY:\n\n';
            
            // Loop through each item in cart and add to summary
            cart.forEach((item, index) => {
                cartSummary += `${index + 1}. ${item.name} - ${item.price}\n`;
            });
            
            // Add total item count to summary
            const totalItems = cart.length;
            cartSummary += `\nTotal Items: ${totalItems}`;
            
            alert(cartSummary);
        }
    });
}

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

// Variable to track the last scroll position
let lastScrollTop = 0;

// Get reference to the navbar element
const navbar = document.querySelector('.navbar');

// Add scroll event listener to window
window.addEventListener('scroll', function () {
    // Get current scroll position
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Apply enhanced shadow effect when page is scrolled down
    if (scrollTop > 10) {
        // Stronger shadow when scrolled
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
    } else {
        // Subtle shadow when at top of page
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
    
    // Update last scroll position
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});
// ============================================
// KEYBOARD SHORTCUTS
// ============================================

// Add keyboard event listener for convenience shortcuts
document.addEventListener('keydown', function (e) {
    // Pressing 'C' key opens cart and shows cart summary
    if (e.key === 'c' || e.key === 'C') {
        cartIcon.click();
    }
    
    // Pressing 'S' key focuses the search input field
    if (e.key === 's' || e.key === 'S') {
        // Prevent default browser search behavior
        e.preventDefault();
        
        // Focus the search input if it exists
        if (searchInput) {
            searchInput.focus();
        }
    }
});

// ============================================
// RESPONSIVE MENU FOR MOBILE
// ============================================

// Initialize mobile menu functionality
function setupMobileMenu() {
    // Get reference to navigation menu
    const navMenu = document.querySelector('.nav-menu');
    
    // Note: A hamburger menu button would require HTML changes
    // Currently, CSS media queries handle mobile responsiveness
    
    // Auto-collapse dropdowns on mobile when user clicks outside of nav items
    document.addEventListener('click', function (e) {
        // Only apply this behavior on mobile (768px and below)
        if (window.innerWidth <= 768) {
            // Check if click was outside of nav items
            if (!e.target.closest('.nav-item')) {
                // Close all open dropdown menus
                navItems.forEach((item) => {
                    const dropdown = item.querySelector('.dropdown-menu');
                    if (dropdown) {
                        // Hide dropdown
                        dropdown.style.opacity = '0';
                        dropdown.style.visibility = 'hidden';
                    }
                });
            }
        }
    });
}

// Initialize mobile menu on page load
setupMobileMenu();

// ============================================
// UTILITY: Prevent dropdown scroll propagation
// ============================================

// Get all dropdown menus and add wheel event listener to prevent scrolling page behind dropdown
document.querySelectorAll('.dropdown-menu').forEach((dropdown) => {
    dropdown.addEventListener('wheel', (e) => {
        // Stop the scroll event from propagating to the page
        e.stopPropagation();
    });
});

// ============================================
// PAGE LOAD & INITIALIZATION
// ============================================

// Execute code when all page content has loaded
document.addEventListener('DOMContentLoaded', function () {
    // Start with page hidden (opacity 0)
    document.body.style.opacity = '0';
    
    // After brief delay, fade in the page with smooth transition
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.6s ease';
    }, 100);
    
    // Log styled message to console indicating successful load
    console.log('%c🌟 HM BEAUTE Store Loaded Successfully! 🌟', 'color: #A67C52; font-size: 14px; font-weight: bold;');
});

// ============================================
// CONSOLE EASTER EGG
// ============================================

// Display stylized company name in browser console
console.log('%cHM BEAUTE', 'color: #A67C52; font-size: 20px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');

// Display company tagline
console.log('%cBeauty that listens.', 'color: #A67C52; font-size: 12px; font-style: italic;');

// Display friendly message
console.log('Made with love for beautiful skin ❤️');
