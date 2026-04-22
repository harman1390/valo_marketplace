// Valorant Points page functionality
let currentPurchase = {};

// Initialize VP page
document.addEventListener('DOMContentLoaded', function() {
    addVPAnimations();
    addStepAnimations();
    addHoverEffects();
});

function addVPAnimations() {
    const vpCards = document.querySelectorAll('.vp-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                }, index * 150);
            }
        });
    }, { threshold: 0.1 });
    
    vpCards.forEach(card => {
        observer.observe(card);
    });
}

function addStepAnimations() {
    const steps = document.querySelectorAll('.step');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    steps.forEach(step => {
        observer.observe(step);
    });
}

function openPurchaseModal(type, product, price, e, imageUrl) {
    if (e) e.stopPropagation();
    
    // Randomly assign region
    const regions = ['Philippines', 'India'];
    const region = regions[Math.floor(Math.random() * regions.length)];
    
    currentPurchase = { type, product, region, price, imageUrl };
    
    const modal = document.getElementById('purchaseModal');
    const modalProduct = document.getElementById('modalProduct');
    const modalType = document.getElementById('modalType');
    const modalPrice = document.getElementById('modalPrice');
    const modalImage = document.getElementById('modalImage');
    
    modalProduct.textContent = region;
    modalType.textContent = product;
    modalPrice.textContent = `₹${(price * 83.33).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
    modalImage.src = imageUrl;
    
    modal.classList.add('active');
    
    setTimeout(() => {
        modal.querySelector('.modal').style.animation = 'fadeInUp 0.5s ease-out';
    }, 100);
}

function closePurchaseModal(e) {
    e.stopPropagation();
    const modal = document.getElementById('purchaseModal');
    const modalElement = modal.querySelector('.modal');
    
    modalElement.style.animation = 'fadeInDown 0.3s ease-out reverse';
    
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
        `Hi! I'd like to purchase: ${currentPurchase.product} Valorant Points (${currentPurchase.region} Server) for ₹${priceInRupees}\n\nPackage Image: ${imageUrl}\n\nPlease let me know availability and payment details.`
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
        `Hi! I'd like to purchase: ${currentPurchase.product} Valorant Points (${currentPurchase.region} Server) for ₹${priceInRupees}\n\nPackage Image: ${imageUrl}\n\nPlease let me know availability and payment details.`
    );
    
    // For Discord, we'll copy message to clipboard since Discord doesn't support pre-filled messages
    navigator.clipboard.writeText(decodeURIComponent(message)).then(() => {
        showNotification('Message copied! Paste it in Discord to contact us.', 'success');
    });
    
    const discordUrl = `https://discord.com/users/1234567890`;
    window.open(discordUrl, '_blank');
    
    trackPurchaseAttempt('discord');
}

function trackPurchaseAttempt(method) {
    console.log(`Purchase attempt via ${method}:`, currentPurchase);
    
    showNotification('VP order received! Contact us to complete purchase.', 'success');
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
        animation: slideInRight 0.3s ease-out;
        box-shadow: 0 10px 30px rgba(0, 70, 255, 0.3);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

function goBack() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 500);
}

function goToAccounts() {
    window.location.href = 'accounts.html';
}

function goToVP() {
    window.location.href = 'vp.html';
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('purchaseModal');
    
    if (modal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closePurchaseModal();
        } else if (e.key === 'Enter') {
            contactWhatsApp();
        }
    }
});

// Click outside modal to close
document.addEventListener('click', function(e) {
    const modal = document.getElementById('purchaseModal');
    const modalContent = modal.querySelector('.modal');
    
    if (modal.classList.contains('active') && !modalContent.contains(e.target)) {
        closePurchaseModal();
    }
});

// Add hover effects to VP cards
function addHoverEffects() {
    document.querySelectorAll('.vp-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Navigation functions
function goToHome() {
    window.location.href = 'index.html';
}

function goToAccounts() {
    window.location.href = 'accounts.html';
}

function goToVP() {
    window.location.href = 'vp.html';
}

function goToServices() {
    window.location.href = 'services.html';
}

function navigateToShop() {
    window.location.href = 'shop.html';
}

function showSellModal() {
    alert('Sell account feature coming soon! Please contact our support team for assistance.');
}

// Call hover effects after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    addHoverEffects();
});
