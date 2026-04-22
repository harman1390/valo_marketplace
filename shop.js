// Unified Shop page functionality
let currentPurchase = {};

// Immediate test to verify script is loading
console.log('shop.js loaded successfully!');
window.testFunction = function() {
    console.log('Test function called - JavaScript is working!');
    alert('JavaScript is working! goToPurchase function should work too.');
};

// Filtering functionality
let currentFilters = {
    budget: 'all',
    rank: 'all',
    feature: 'all',
    minPrice: 0,
    maxPrice: 50000
};

let activeDropdown = null;

// Dropdown functionality
function toggleDropdown(dropdownId) {
    const dropdown = document.getElementById(dropdownId);
    
    // Close all other dropdowns
    document.querySelectorAll('.dropdown-content').forEach(dd => {
        if (dd.id !== dropdownId) {
            dd.classList.remove('active');
        }
    });
    
    // Toggle current dropdown
    dropdown.classList.toggle('active');
    
    // Update active dropdown tracking
    activeDropdown = dropdown.classList.contains('active') ? dropdownId : null;
}

// Close dropdowns when clicking outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.dropdown')) {
        document.querySelectorAll('.dropdown-content').forEach(dd => {
            dd.classList.remove('active');
        });
        activeDropdown = null;
    }
});

// Budget dropdown functions
function toggleBudgetDropdown() {
    const dropdown = document.getElementById('budget-dropdown');
    
    // Close all other dropdowns
    document.querySelectorAll('.dropdown-content').forEach(dd => {
        if (dd.id !== 'budget-dropdown') {
            dd.classList.remove('active');
        }
    });
    
    // Toggle current dropdown
    dropdown.classList.toggle('active');
}

function updateBudgetFromInputs() {
    const minInput = document.getElementById('min-price-input');
    const maxInput = document.getElementById('max-price-input');
    const slider = document.getElementById('budget-slider');
    const dropdownText = document.getElementById('budget-dropdown-text');
    
    let minValue = parseInt(minInput.value) || 0;
    let maxValue = parseInt(maxInput.value) || 50000;
    
    // Validate ranges
    if (minValue < 0) minValue = 0;
    if (maxValue > 50000) maxValue = 50000;
    if (minValue > maxValue) {
        minValue = maxValue;
        minInput.value = minValue;
    }
    
    // Update slider to match max value
    slider.value = maxValue;
    
    // Update display
    const displayString = `\u20B9${minValue.toLocaleString()} - \u20B9${maxValue.toLocaleString()}`;
    dropdownText.textContent = displayString;
    
    // Update filters
    currentFilters.minPrice = minValue;
    currentFilters.maxPrice = maxValue;
    currentFilters.budget = 'custom';
    
    applyFilters();
}

function updateBudgetFromSlider() {
    const slider = document.getElementById('budget-slider');
    const minInput = document.getElementById('min-price-input');
    const maxInput = document.getElementById('max-price-input');
    const dropdownText = document.getElementById('budget-dropdown-text');
    
    const maxValue = parseInt(slider.value);
    const minValue = parseInt(minInput.value) || 0;
    
    // Update max input to match slider
    maxInput.value = maxValue;
    
    // Update display
    const displayString = `\u20B9${minValue.toLocaleString()} - \u20B9${maxValue.toLocaleString()}`;
    dropdownText.textContent = displayString;
    
    // Update filters
    currentFilters.minPrice = minValue;
    currentFilters.maxPrice = maxValue;
    currentFilters.budget = 'custom';
    
    applyFilters();
}

// Rank dropdown functions
function toggleRankDropdown() {
    const dropdown = document.getElementById('rank-dropdown');
    
    // Close all other dropdowns
    document.querySelectorAll('.dropdown-content').forEach(dd => {
        if (dd.id !== 'rank-dropdown') {
            dd.classList.remove('active');
        }
    });
    
    // Toggle current dropdown
    dropdown.classList.toggle('active');
}

function setRankOption(rank) {
    const dropdownText = document.getElementById('rank-dropdown-text');
    
    dropdownText.textContent = rank === 'all' ? 'All Ranks' : rank.charAt(0).toUpperCase() + rank.slice(1);
    currentFilters.rank = rank;
    
    // Close dropdown
    document.getElementById('rank-dropdown').classList.remove('active');
    
    applyFilters();
}

// Feature dropdown functions
function toggleFeatureDropdown() {
    const dropdown = document.getElementById('feature-dropdown');
    
    // Close all other dropdowns
    document.querySelectorAll('.dropdown-content').forEach(dd => {
        if (dd.id !== 'feature-dropdown') {
            dd.classList.remove('active');
        }
    });
    
    // Toggle current dropdown
    dropdown.classList.toggle('active');
}

function setFeatureOption(feature) {
    const dropdownText = document.getElementById('feature-dropdown-text');
    
    const featureNames = {
        'all': 'All Features',
        'premium': 'Premium Skins',
        'agents': 'All Agents',
        'instant': 'Instant Delivery'
    };
    
    dropdownText.textContent = featureNames[feature];
    currentFilters.feature = feature;
    
    // Close dropdown
    document.getElementById('feature-dropdown').classList.remove('active');
    
    applyFilters();
}

// Account data with prices and features
const accountData = [
    {
        rank: 'radiant',
        price: 41662,
        features: ['premium', 'agents', 'instant'],
        element: null
    },
    {
        rank: 'immortal',
        price: 33329,
        features: ['premium', 'agents', 'instant'],
        element: null
    },
    {
        rank: 'diamond',
        price: 24996,
        features: ['premium', 'agents', 'instant'],
        element: null
    },
    {
        rank: 'platinum',
        price: 16662,
        features: ['agents', 'instant'],
        element: null
    },
    {
        rank: 'gold',
        price: 8329,
        features: ['agents', 'instant'],
        element: null
    },
    {
        rank: 'silver',
        price: 4995,
        features: ['instant'],
        element: null
    }
];

function initializeFiltering() {
    // Link account cards to data
    const cards = document.querySelectorAll('.account-card');
    cards.forEach((card, index) => {
        if (accountData[index]) {
            accountData[index].element = card;
            // Ensure all accounts are visible initially
            card.style.display = 'block';
        }
    });
    
    // Set initial filter states
    resetFilters();
}

function filterByBudget(budget) {
    currentFilters.budget = budget;
    updateFilterButtons('budget', budget);
    applyFilters();
}

function filterByRank(rank) {
    currentFilters.rank = rank;
    updateFilterButtons('rank', rank);
    applyFilters();
}

function filterByFeature(feature) {
    currentFilters.feature = feature;
    updateFilterButtons('feature', feature);
    applyFilters();
}

function updateFilterButtons(type, value) {
    const buttons = document.querySelectorAll(`[data-${type}]`);
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute(`data-${type}`) === value) {
            btn.classList.add('active');
        }
    });
}

function applyFilters() {
    let visibleCount = 0;
    
    accountData.forEach((account, index) => {
        if (!account.element) return;
        
        let show = true;
        
        // Budget filter (new dropdown system)
        if (currentFilters.budget === 'custom') {
            if (account.price < currentFilters.minPrice || account.price > currentFilters.maxPrice) {
                show = false;
            }
        } else if (currentFilters.budget !== 'all') {
            if (currentFilters.budget === 'under5k' && account.price >= 5000) show = false;
            if (currentFilters.budget === 'under10k' && account.price >= 10000) show = false;
            if (currentFilters.budget === 'over10k' && account.price <= 10000) show = false;
        }
        
        // Rank filter
        if (currentFilters.rank !== 'all' && account.rank !== currentFilters.rank) {
            show = false;
        }
        
        // Feature filter
        if (currentFilters.feature !== 'all' && !account.features.includes(currentFilters.feature)) {
            show = false;
        }
        
        // Apply visibility
        if (show) {
            account.element.style.display = 'block';
            visibleCount++;
        } else {
            account.element.style.display = 'none';
        }
    });
    
    // Update count and stats
    updateFilterCount(visibleCount);
    updateMarketplaceStats();
}

function updateFilterCount(count) {
    const countElement = document.getElementById('filterCount');
    if (count === 0) {
        countElement.textContent = 'No accounts found';
    } else {
        countElement.textContent = `Showing ${count} account${count !== 1 ? 's' : ''}`;
    }
}

function resetFilters() {
    currentFilters = {
        budget: 'all',
        rank: 'all',
        feature: 'all'
    };
    
    // Reset all buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Set active states for "all" options
    document.querySelectorAll('[data-budget="all"], [data-rank="all"], [data-feature="all"]').forEach(btn => {
        btn.classList.add('active');
    });
    
    // Show all accounts
    accountData.forEach(account => {
        if (account.element) {
            account.element.style.display = 'block';
        }
    });
    
    updateFilterCount(accountData.length);
}

// Authentication functionality
let currentUser = null;

function checkAuthState() {
    const authBtn = document.getElementById('authBtn');
    const authBtnText = document.getElementById('authBtnText');
    
    // Check if user is logged in (using localStorage for demo)
    const savedUser = localStorage.getItem('currentUser');
    
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        authBtn.classList.add('signed-in');
        authBtn.classList.remove('signed-out');
        authBtnText.textContent = 'Sign Out';
    } else {
        currentUser = null;
        authBtn.classList.add('signed-out');
        authBtn.classList.remove('signed-in');
        authBtnText.textContent = 'Sign In';
    }
}

function toggleAuth() {
    if (currentUser) {
        // Sign out
        localStorage.removeItem('currentUser');
        currentUser = null;
        console.log('User signed out');
    } else {
        // Sign in (demo - create a mock user)
        const mockUser = {
            id: 'user_' + Date.now(),
            name: 'Demo User',
            email: 'demo@example.com',
            signedInAt: new Date().toISOString()
        };
        localStorage.setItem('currentUser', JSON.stringify(mockUser));
        currentUser = mockUser;
        console.log('User signed in:', mockUser);
    }
    
    // Update UI
    checkAuthState();
}

// Navigation to purchase page
function goToPurchase(type, name, rank, price, image) {
    console.log('goToPurchase called with:', { type, name, rank, price, image });
    
    const params = new URLSearchParams({
        type: type,
        name: name,
        rank: rank,
        price: price,
        image: image
    });
    
    const url = `purchase.html?${params.toString()}`;
    console.log('Navigating to:', url);
    
    // Try to navigate
    try {
        window.location.href = url;
    } catch (error) {
        console.error('Navigation error:', error);
        alert('Error navigating to purchase page. Please try again.');
    }
}

// Test function to verify JavaScript is working
function testFunction() {
    console.log('Test function called - JavaScript is working!');
    alert('JavaScript is working! Check console for goToPurchase logs.');
}

// Initialize shop page
document.addEventListener('DOMContentLoaded', function() {
    addAnimations();
    addHoverEffects();
    initializeTabSwitching();
    initializeFiltering();
    parseURLParameters();
    updateMarketplaceStats();
    checkAuthState();
    
    // Test that functions are loaded
    console.log('Shop page loaded - goToPurchase function available:', typeof goToPurchase);
});

function parseURLParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    
    // Parse budget parameters
    if (urlParams.has('maxPrice')) {
        const maxPrice = parseInt(urlParams.get('maxPrice'));
        if (maxPrice <= 5000) {
            filterByBudget('under5k');
        } else if (maxPrice <= 10000) {
            filterByBudget('under10k');
        }
    }
    
    if (urlParams.has('minPrice')) {
        const minPrice = parseInt(urlParams.get('minPrice'));
        if (minPrice >= 10001) {
            filterByBudget('over10k');
        }
    }
    
    // Parse rank parameter
    if (urlParams.has('rank')) {
        const rank = urlParams.get('rank');
        filterByRank(rank);
    }
    
    // Parse feature parameter
    if (urlParams.has('feature')) {
        const feature = urlParams.get('feature');
        filterByFeature(feature);
    }
}

function updateMarketplaceStats() {
    const totalAccountsElement = document.getElementById('totalAccounts');
    const visibleAccounts = document.querySelectorAll('.account-card:not([style*="display: none"])').length;
    totalAccountsElement.textContent = visibleAccounts;
}

function updateFilterCount(count) {
    const countElement = document.getElementById('filterCount');
    const totalAccountsElement = document.getElementById('totalAccounts');
    
    if (count === 0) {
        countElement.textContent = 'No accounts found';
    } else {
        countElement.textContent = `Showing ${count} account${count !== 1 ? 's' : ''}`;
    }
    
    totalAccountsElement.textContent = count;
}

function initializeTabSwitching() {
    // Set initial state
    const accountsSection = document.getElementById('accounts-section');
    const vpSection = document.getElementById('vp-section');
    
    // Ensure only accounts section is visible initially
    accountsSection.classList.add('active');
    vpSection.classList.remove('active');
    
    // Add entrance animation to initial cards
    setTimeout(() => {
        animateCards('accounts');
    }, 100);
}

function switchTab(tabName) {
    const accountsSection = document.getElementById('accounts-section');
    const vpSection = document.getElementById('vp-section');
    const filterSection = document.getElementById('filterSection');
    const tabs = document.querySelectorAll('.nav-tab');
    
    // Update tab states with animation
    tabs.forEach(tab => {
        if (tab.dataset.tab === tabName) {
            tab.classList.add('active');
        } else {
            tab.classList.remove('active');
        }
    });
    
    // Smooth section switching with animations
    if (tabName === 'accounts') {
        // Show filter section
        filterSection.classList.remove('hidden');
        
        // Fade out VP section
        vpSection.style.animation = 'fadeOut 0.3s ease-out forwards';
        
        setTimeout(() => {
            vpSection.classList.remove('active');
            vpSection.style.animation = '';
            
            // Fade in accounts section
            accountsSection.classList.add('active');
            accountsSection.style.animation = 'fadeIn 0.4s ease-out forwards';
            
            // Animate cards after section appears
            setTimeout(() => {
                animateCards('accounts');
            }, 200);
        }, 300);
        
    } else if (tabName === 'vp') {
        // Hide filter section
        filterSection.classList.add('hidden');
        
        // Fade out accounts section
        accountsSection.style.animation = 'fadeOut 0.3s ease-out forwards';
        
        setTimeout(() => {
            accountsSection.classList.remove('active');
            accountsSection.style.animation = '';
            
            // Fade in VP section
            vpSection.classList.add('active');
            vpSection.style.animation = 'fadeIn 0.4s ease-out forwards';
            
            // Animate cards after section appears
            setTimeout(() => {
                animateCards('vp');
            }, 200);
        }, 300);
    }
}

function animateCards(section) {
    let cards;
    if (section === 'accounts') {
        cards = document.querySelectorAll('.account-card');
    } else {
        cards = document.querySelectorAll('.vp-card');
    }
    
    cards.forEach((card, index) => {
        // Reset animation
        card.style.animation = 'none';
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        
        // Trigger animation with delay
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Animate steps if VP section
    if (section === 'vp') {
        const steps = document.querySelectorAll('.step');
        steps.forEach((step, index) => {
            step.style.animation = 'none';
            step.style.opacity = '0';
            step.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                step.style.animation = `fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards`;
                step.style.opacity = '1';
                step.style.transform = 'translateY(0)';
            }, (cards.length * 100) + (index * 50));
        });
    }
}

function addAnimations() {
    // Add entrance animation to shop header
    const shopHeader = document.querySelector('.shop-header');
    if (shopHeader) {
        shopHeader.style.animation = 'fadeInDown 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    }
}

function openPurchaseModal(type, rank, price, e, imageUrl) {
    if (e) e.stopPropagation();
    
    // Randomly assign region
    const regions = ['Philippines', 'India'];
    const region = regions[Math.floor(Math.random() * regions.length)];
    
    currentPurchase = { type, rank, region, price, imageUrl };
    
    const modal = document.getElementById('purchaseModal');
    const modalProduct = document.getElementById('modalProduct');
    const modalType = document.getElementById('modalType');
    const modalPrice = document.getElementById('modalPrice');
    const modalPriceSummary = document.getElementById('modalPriceSummary');
    const modalPriceTotal = document.getElementById('modalPriceTotal');
    const modalRegion = document.getElementById('modalRegion');
    const modalRank = document.getElementById('modalRank');
    const modalRankBadge = document.getElementById('modalRankBadge');
    const modalImage = document.getElementById('modalImage');
    
    // Set account details
    modalProduct.textContent = `${rank} Account`;
    modalType.textContent = `Premium Valorant Account`;
    const priceInRupees = (price * 83.33).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    modalPrice.textContent = `\u20B9${priceInRupees}`;
    modalPriceSummary.textContent = `\u20B9${priceInRupees}`;
    modalPriceTotal.textContent = `\u20B9${priceInRupees}`;
    modalRegion.textContent = region;
    modalRank.textContent = rank;
    modalRankBadge.textContent = rank;
    
    // Set rank badge class
    modalRankBadge.className = `rank-badge-large ${rank.toLowerCase()}`;
    
    modalImage.src = imageUrl;
    
    modal.classList.add('active');
    
    setTimeout(() => {
        modal.querySelector('.modal').style.animation = 'fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }, 100);
}

function closePurchaseModal(e) {
    if (e) e.stopPropagation();
    const modal = document.getElementById('purchaseModal');
    const modalElement = modal.querySelector('.modal');
    
    modalElement.style.animation = 'fadeInDown 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse';
    
    setTimeout(() => {
        modal.classList.remove('active');
        modalElement.style.animation = '';
    }, 300);
}

function contactWhatsApp(e) {
    e.stopPropagation();
    const imageUrl = currentPurchase.imageUrl || '';
    const priceInRupees = (currentPurchase.price * 83.33).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const message = encodeURIComponent(
        `Hi! I'd like to purchase: ${currentPurchase.product} ${currentPurchase.type === 'account' ? 'Account' : 'Valorant Points'} (${currentPurchase.region} Server) for ₹${priceInRupees}\n\n${currentPurchase.type === 'account' ? 'Account Image' : 'Package Image'}: ${imageUrl}\n\nPlease let me know availability and payment details.`
    );
    
    const whatsappUrl = `https://wa.me/1234567890?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    trackPurchaseAttempt('whatsapp');
}

function contactDiscord(e) {
    e.stopPropagation();
    const imageUrl = currentPurchase.imageUrl || '';
    const priceInRupees = (currentPurchase.price * 83.33).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const message = encodeURIComponent(
        `Hi! I'd like to purchase: ${currentPurchase.product} ${currentPurchase.type === 'account' ? 'Account' : 'Valorant Points'} (${currentPurchase.region} Server) for ₹${priceInRupees}\n\n${currentPurchase.type === 'account' ? 'Account Image' : 'Package Image'}: ${imageUrl}\n\nPlease let me know availability and payment details.`
    );
    
    // For Discord, we'll copy message to clipboard since Discord doesn't support pre-filled messages
    navigator.clipboard.writeText(decodeURIComponent(message)).then(() => {
        showNotification('Message copied! Paste it in Discord to contact us.', 'success');
    });
    
    const discordUrl = `https://discord.com/users/1234567890`;
    window.open(discordUrl, '_blank');
    
    trackPurchaseAttempt('discord');
}

function contactVPWhatsApp(amount, price) {
    const regions = ['Philippines', 'India'];
    const region = regions[Math.floor(Math.random() * regions.length)];
    
    const priceInRupees = (price * 83.33).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const message = encodeURIComponent(
        `Hi! I'd like to purchase: ${amount} Valorant Points (${region} Server) for ₹${priceInRupees}\n\nPlease let me know availability and payment details.`
    );
    
    const whatsappUrl = `https://wa.me/1234567890?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    showNotification('VP order received! Contact us to complete purchase.', 'success');
}

function contactVPDiscord(amount, price) {
    const regions = ['Philippines', 'India'];
    const region = regions[Math.floor(Math.random() * regions.length)];
    
    const priceInRupees = (price * 83.33).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const message = encodeURIComponent(
        `Hi! I'd like to purchase: ${amount} Valorant Points (${region} Server) for ₹${priceInRupees}\n\nPlease let me know availability and payment details.`
    );
    
    // For Discord, we'll copy message to clipboard since Discord doesn't support pre-filled messages
    navigator.clipboard.writeText(decodeURIComponent(message)).then(() => {
        showNotification('Message copied! Paste it in Discord to contact us.', 'success');
    });
    
    const discordUrl = `https://discord.com/users/1234567890`;
    window.open(discordUrl, '_blank');
}

// Review functionality
let currentRating = 0;

function openReviewModal() {
    const modal = document.getElementById('reviewModal');
    modal.classList.add('active');
    
    setTimeout(() => {
        modal.querySelector('.modal').style.animation = 'fadeInUp 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    }, 100);
}

function closeReviewModal(e) {
    if (e) e.stopPropagation();
    const modal = document.getElementById('reviewModal');
    const modalElement = modal.querySelector('.modal');
    
    modalElement.style.animation = 'fadeInDown 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse';
    
    setTimeout(() => {
        modal.classList.remove('active');
        modalElement.style.animation = '';
        resetReviewForm();
    }, 300);
}

function setRating(rating) {
    currentRating = rating;
    
    // Update star buttons
    const starButtons = document.querySelectorAll('.star-btn');
    starButtons.forEach((btn, index) => {
        if (index < rating) {
            btn.classList.add('active');
            btn.textContent = '★';
        } else {
            btn.classList.remove('active');
            btn.textContent = '☆';
        }
    });
}

function resetReviewForm() {
    document.getElementById('reviewName').value = '';
    document.getElementById('reviewText').value = '';
    document.getElementById('reviewType').value = '';
    setRating(0);
}

function submitReview(e) {
    e.stopPropagation();
    
    const name = document.getElementById('reviewName').value.trim();
    const rating = currentRating;
    const reviewText = document.getElementById('reviewText').value.trim();
    const reviewType = document.getElementById('reviewType').value;
    
    // Validation
    if (!name || !reviewText || !reviewType) {
        showNotification('Please fill in all required fields.', 'error');
        return;
    }
    
    if (rating === 0) {
        showNotification('Please select a rating.', 'error');
        return;
    }
    
    // Save review (in real app, this would be sent to server)
    const review = {
        name,
        rating,
        reviewText,
        reviewType,
        timestamp: new Date().toISOString()
    };
    
    console.log('Review submitted:', review);
    
    // Save to localStorage for demo purposes
    let reviews = JSON.parse(localStorage.getItem('valorantReviews') || '[]');
    reviews.unshift(review);
    localStorage.setItem('valorantReviews', JSON.stringify(reviews.slice(0, 50))); // Keep only last 50 reviews
    
    showNotification('Thank you for your review!', 'success');
    closeReviewModal(e);
}

function trackPurchaseAttempt(method) {
    console.log(`Purchase attempt via ${method}:`, currentPurchase);
    
    const productType = currentPurchase.type === 'account' ? 'Account' : 'VP Package';
    showNotification(`${productType} order received! Contact us to complete purchase.`, 'success');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #0046ff, #00d4ff)' : 'linear-gradient(45deg, #ff4466, #ff6688)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        font-weight: 500;
        z-index: 3000;
        animation: slideInRight 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 0 10px 30px rgba(0, 70, 255, 0.3);
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 400);
    }, 3000);
}

function goBack() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

function goToHome() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

// Add hover effects to cards
function addHoverEffects() {
    // Account cards
    document.querySelectorAll('.account-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // VP cards
    document.querySelectorAll('.vp-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('purchaseModal');
    
    if (modal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closePurchaseModal(e);
        } else if (e.key === 'Enter') {
            contactWhatsApp(e);
        }
    }
    
    // Tab switching with keyboard
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        const activeTab = document.querySelector('.nav-tab.active');
        const tabs = Array.from(document.querySelectorAll('.nav-tab'));
        const currentIndex = tabs.indexOf(activeTab);
        
        let nextIndex;
        if (e.key === 'ArrowLeft') {
            nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
        } else {
            nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
        }
        
        tabs[nextIndex].click();
    }
});

// Click outside modal to close
document.addEventListener('click', function(e) {
    const modal = document.getElementById('purchaseModal');
    const modalContent = modal.querySelector('.modal');
    
    if (modal.classList.contains('active') && !modalContent.contains(e.target)) {
        closePurchaseModal(e);
    }
});

// Add custom animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    .content-section {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    }
    
    .content-section.active {
        opacity: 1;
        transform: translateY(0);
    }
    
    .nav-tab {
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .account-card, .vp-card {
        transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .buy-btn {
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .buy-btn:hover {
        transform: translateY(-2px) scale(1.05);
        box-shadow: 0 10px 25px rgba(0, 70, 255, 0.4);
    }
`;
document.head.appendChild(style);
