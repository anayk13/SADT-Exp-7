// Simple JavaScript for interactive functionality
document.addEventListener('DOMContentLoaded', function() {
    // Cart functionality
    const cartBtn = document.querySelector('.cart-btn');
    const cartCount = document.querySelector('.cart-count');
    const addBtns = document.querySelectorAll('.add-btn');
    
    let cartItems = 0;
    
    // Add to cart functionality
    addBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            cartItems++;
            cartCount.textContent = cartItems;
            
            // Update checkout section
            updateCheckoutSection();
            
            // Add visual feedback
            btn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 150);
            
            // Show cart animation
            cartBtn.style.transform = 'scale(1.1)';
            setTimeout(() => {
                cartBtn.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Update checkout section
    function updateCheckoutSection() {
        const itemCount = document.querySelector('.item-count');
        const totalPrice = document.querySelector('.total-price');
        const checkoutBtn = document.querySelector('.checkout-btn');
        
        if (itemCount && totalPrice && checkoutBtn) {
            itemCount.textContent = `${cartItems} item${cartItems !== 1 ? 's' : ''}`;
            totalPrice.textContent = `₹${cartItems * 50}`; // Dummy calculation
            
            // Show/hide checkout section based on cart items
            const checkoutSection = document.querySelector('.checkout-section');
            if (checkoutSection) {
                checkoutSection.style.display = cartItems > 0 ? 'block' : 'none';
            }
        }
    }
    
    // Checkout button functionality
    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (cartItems > 0) {
                alert(`Proceeding to checkout with ${cartItems} items!`);
                // In a real app, this would navigate to checkout page
            }
        });
    }
    
    // Bottom navigation active state
    const navItems = document.querySelectorAll('.nav-item');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.transform = 'scale(1.02)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.parentElement.style.transform = 'scale(1)';
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add loading states for better UX
    const cards = document.querySelectorAll('.reorder-item, .category-card, .deal-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        observer.observe(card);
    });
    
    // Location selector functionality
    const location = document.querySelector('.location');
    
    location.addEventListener('click', function() {
        // In a real app, this would open a location picker modal
        alert('Location picker would open here');
    });
    
    // View all buttons functionality
    const viewAllBtns = document.querySelectorAll('.view-all-btn');
    
    viewAllBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // In a real app, this would navigate to the respective section
            console.log('Navigate to full section');
        });
    });
    
    // Category card click functionality
    const categoryCards = document.querySelectorAll('.category-card');
    
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h3').textContent;
            console.log(`Navigate to ${categoryName} category`);
            // In a real app, this would navigate to the category page
        });
    });
    
    // Deal card click functionality
    const dealCards = document.querySelectorAll('.deal-card');
    
    dealCards.forEach(card => {
        card.addEventListener('click', function() {
            const dealTitle = this.querySelector('h3').textContent;
            console.log(`View deal: ${dealTitle}`);
            // In a real app, this would navigate to the deal details
        });
    });
    
    // Reorder item click functionality
    const reorderItems = document.querySelectorAll('.reorder-item');
    
    reorderItems.forEach(item => {
        item.addEventListener('click', function(e) {
            // Don't trigger if clicking the add button
            if (!e.target.classList.contains('add-btn')) {
                const itemName = this.querySelector('h3').textContent;
                console.log(`View item: ${itemName}`);
                // In a real app, this would navigate to the product page
            }
        });
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const activeElement = document.activeElement;
            if (activeElement.classList.contains('add-btn') || 
                activeElement.classList.contains('category-card') ||
                activeElement.classList.contains('deal-card') ||
                activeElement.classList.contains('reorder-item')) {
                e.preventDefault();
                activeElement.click();
            }
        }
    });
    
    // Initialize cart count from localStorage (if available)
    const savedCartCount = localStorage.getItem('cartCount');
    if (savedCartCount) {
        cartItems = parseInt(savedCartCount);
        cartCount.textContent = cartItems;
        updateCheckoutSection();
    }
    
    // Save cart count to localStorage
    function saveCartCount() {
        localStorage.setItem('cartCount', cartItems.toString());
    }
    
    // Update save function when cart changes
    addBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            setTimeout(saveCartCount, 0);
        });
    });
    
    // Initialize checkout section visibility
    updateCheckoutSection();
});
