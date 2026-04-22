// Intro page navigation
function navigateToShop() {
    // Add fade out animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        window.location.href = 'shop.html';
    }, 500);
}

// Add some interactive animations
document.addEventListener('DOMContentLoaded', function() {
    // Create floating particles dynamically
    // createParticles(); // Disabled - remove floating elements
    
    // Add mouse move effect to floating cards
    addMouseMoveEffect();
    
    // Initialize random reviews if none exist
    initializeRandomReviews();
    
    // Load reviews
    loadReviews();
});

function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(0, ${Math.random() * 100 + 155}, 255, ${Math.random() * 0.5 + 0.3})`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        particlesContainer.appendChild(particle);
    }
}

function addMouseMoveEffect() {
    const floatingCards = document.querySelectorAll('.floating-card');
    
    document.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        
        floatingCards.forEach((card, index) => {
            const depth = (index + 1) * 0.5;
            const moveX = mouseX * depth * 20;
            const moveY = mouseY * depth * 20;
            
            card.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });
    });
}

// Reviews functionality
function initializeRandomReviews() {
    const sampleReviews = [
        {
            name: "Alex Chen",
            rating: 5,
            reviewText: "Amazing service! Got my Radiant account instantly. The rank was exactly as described and the delivery was super fast. Highly recommend!",
            reviewType: "account",
            timestamp: new Date(Date.now() - 86400000).toISOString()
        },
        {
            name: "Sarah Johnson",
            rating: 4,
            reviewText: "Great Valorant Points service. Purchased 4750 VP and received them within minutes. The process was smooth and hassle-free.",
            reviewType: "vp",
            timestamp: new Date(Date.now() - 172800000).toISOString()
        },
        {
            name: "Mike Wilson",
            rating: 5,
            reviewText: "Outstanding account service! Immortal rank with all agents unlocked and premium skins. Customer support was very helpful throughout the process.",
            reviewType: "account",
            timestamp: new Date(Date.now() - 259200000).toISOString()
        },
        {
            name: "Emma Davis",
            rating: 4,
            reviewText: "Quick and reliable VP delivery. Bought 2350 VP for battle pass and got them instantly. Best prices I've found!",
            reviewType: "vp",
            timestamp: new Date(Date.now() - 345600000).toISOString()
        },
        {
            name: "David Lee",
            rating: 5,
            reviewText: "Perfect Diamond account! All skins included and the rank placement service was excellent. Account details were accurate and delivery was immediate.",
            reviewType: "account",
            timestamp: new Date(Date.now() - 518400000).toISOString()
        },
        {
            name: "Lisa Park",
            rating: 3,
            reviewText: "Good VP service but took longer than expected. 1000 VP arrived after 2 hours. Customer support was helpful though.",
            reviewType: "vp",
            timestamp: new Date(Date.now() - 604800000).toISOString()
        },
        {
            name: "James Taylor",
            rating: 4,
            reviewText: "Excellent Platinum account service! Fast delivery and great communication. The account had all the features promised.",
            reviewType: "account",
            timestamp: new Date(Date.now() - 777600000).toISOString()
        },
        {
            name: "Sophie Martin",
            rating: 5,
            reviewText: "Amazing 575 VP package! Perfect for beginners and the price was unbeatable. Got my points within 5 minutes.",
            reviewType: "vp",
            timestamp: new Date(Date.now() - 86400000).toISOString()
        }
    ];
    
    // Check if reviews already exist, if not, add sample reviews
    const existingReviews = JSON.parse(localStorage.getItem('valorantReviews') || '[]');
    if (existingReviews.length === 0) {
        localStorage.setItem('valorantReviews', JSON.stringify(sampleReviews));
    }
}

function loadReviews() {
    const reviews = JSON.parse(localStorage.getItem('valorantReviews') || '[]');
    const reviewsContainer = document.getElementById('reviewsContainer');
    const totalReviews = document.getElementById('totalReviews');
    const avgRating = document.getElementById('avgRating');
    const noReviews = document.getElementById('noReviews');
    
    if (reviews.length === 0) {
        reviewsContainer.style.display = 'none';
        noReviews.style.display = 'block';
        totalReviews.textContent = '0';
        avgRating.textContent = '0.0';
    } else {
        reviewsContainer.style.display = 'block';
        noReviews.style.display = 'none';
        totalReviews.textContent = reviews.length;
        
        // Calculate average rating (5-star system)
        const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
        const avg = (totalRating / reviews.length).toFixed(1);
        avgRating.textContent = avg;
        
        // Display reviews
        reviewsContainer.innerHTML = '';
        reviews.forEach(review => {
            const reviewCard = document.createElement('div');
            reviewCard.className = 'review-card';
            
            const date = new Date(review.timestamp);
            const formattedDate = date.toLocaleDateString();
            
            reviewCard.innerHTML = `
                <div class="review-header">
                    <div class="review-name">${review.name}</div>
                    <div class="review-rating">${'★'.repeat(review.rating)}</div>
                    <div class="review-type">${review.reviewType === 'account' ? 'Account' : 'Valorant Points'}</div>
                </div>
                <div class="review-text">${review.reviewText}</div>
                <div class="review-date">${formattedDate}</div>
            `;
            
            reviewsContainer.appendChild(reviewCard);
        });
    }
}

// Marketplace functionality
function goToHome() {
    window.location.href = 'index.html';
}

function showSellModal() {
    showNotification('Sell account feature coming soon!', 'info');
}

// Smooth scroll for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scroll to anchor links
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
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.site-header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            header.style.background = 'rgba(10, 10, 10, 0.95)';
        }
    });
});

// Add keyboard navigation
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' || e.key === ' ') {
        const enterBtn = document.querySelector('.enter-btn');
        if (enterBtn && document.activeElement === enterBtn) {
            navigateToShop();
        }
    }
});
