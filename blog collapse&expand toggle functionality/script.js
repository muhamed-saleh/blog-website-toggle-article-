// Custom JavaScript for Blog Website

document.addEventListener('DOMContentLoaded', function() {
    
    // Initialize all interactive features
    initScrollToTop();
    initSmoothScrolling();
    initToggleButtons();
    initNavbarEffects();
    initArticleAnimations();
    initLoadingEffects();
    
    console.log('Blog website initialized successfully!');
});

// Scroll to Top Button
function initScrollToTop() {
    // Create scroll to top button
    const scrollButton = document.createElement('button');
    scrollButton.className = 'scroll-to-top';
    scrollButton.innerHTML = '<i class="bi bi-arrow-up"></i>';
    scrollButton.setAttribute('aria-label', 'العودة للأعلى');
    document.body.appendChild(scrollButton);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollButton.classList.add('show');
        } else {
            scrollButton.classList.remove('show');
        }
    });
    
    // Scroll to top when clicked
    scrollButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for navbar height
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                updateActiveNavLink(targetId);
            }
        });
    });
}

// Update Active Navigation Link
function updateActiveNavLink(targetId) {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === targetId) {
            link.classList.add('active');
        }
    });
}

// Enhanced Toggle Button Functionality
function initToggleButtons() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-bs-target');
            const collapseElement = document.querySelector(target);
            const icon = this.querySelector('i');
            
            // Add loading state
            this.style.pointerEvents = 'none';
            
            setTimeout(() => {
                this.style.pointerEvents = 'auto';
            }, 400);
            
            // Handle collapse events
            collapseElement.addEventListener('shown.bs.collapse', function() {
                // Scroll to the expanded content
                setTimeout(() => {
                    const cardElement = this.closest('.article-card');
                    const offsetTop = cardElement.offsetTop - 100;
                    
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }, 100);
            });
        });
    });
}

// Navbar Effects on Scroll
function initNavbarEffects() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add background blur effect
        if (scrollTop > 50) {
            navbar.style.backgroundColor = 'rgba(13, 110, 253, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.backgroundColor = 'rgba(13, 110, 253, 1)';
            navbar.style.backdropFilter = 'none';
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Article Card Animations
function initArticleAnimations() {
    const articleCards = document.querySelectorAll('.article-card');
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Initially hide cards and observe them
    articleCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        observer.observe(card);
    });
    
    // Add hover effects
    articleCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Loading Effects
function initLoadingEffects() {
    // Simulate content loading
    const contentElements = document.querySelectorAll('.card-body p, .article-content p');
    
    contentElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 50);
    });
}

// Utility Functions

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Enhanced Collapse Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Add custom collapse behavior
    const collapseElements = document.querySelectorAll('.collapse');
    
    collapseElements.forEach(element => {
        element.addEventListener('show.bs.collapse', function() {
            // Add expanding animation class
            this.classList.add('expanding');
        });
        
        element.addEventListener('shown.bs.collapse', function() {
            // Remove expanding class and add expanded class
            this.classList.remove('expanding');
            this.classList.add('expanded');
            
            // Update button text or icon if needed
            const button = document.querySelector(`[data-bs-target="#${this.id}"]`);
            if (button) {
                button.setAttribute('aria-label', 'طي المحتوى');
            }
        });
        
        element.addEventListener('hide.bs.collapse', function() {
            // Add collapsing animation class
            this.classList.add('collapsing-custom');
            this.classList.remove('expanded');
        });
        
        element.addEventListener('hidden.bs.collapse', function() {
            // Remove collapsing class
            this.classList.remove('collapsing-custom');
            
            // Update button text or icon if needed
            const button = document.querySelector(`[data-bs-target="#${this.id}"]`);
            if (button) {
                button.setAttribute('aria-label', 'توسيع المحتوى');
            }
        });
    });
});

// Keyboard Navigation Support
document.addEventListener('keydown', function(e) {
    // ESC key to close all expanded articles
    if (e.key === 'Escape') {
        const expandedElements = document.querySelectorAll('.collapse.show');
        expandedElements.forEach(element => {
            const button = document.querySelector(`[data-bs-target="#${element.id}"]`);
            if (button) {
                button.click();
            }
        });
    }
    
    // Space or Enter to toggle focused article
    if ((e.key === ' ' || e.key === 'Enter') && e.target.classList.contains('toggle-btn')) {
        e.preventDefault();
        e.target.click();
    }
});

// Print Functionality
function printArticle(articleId) {
    const article = document.querySelector(`#${articleId}`);
    if (article) {
        // Expand the article content before printing
        const collapseElement = article.querySelector('.collapse');
        if (collapseElement && !collapseElement.classList.contains('show')) {
            const button = article.querySelector('.toggle-btn');
            if (button) {
                button.click();
                setTimeout(() => {
                    window.print();
                }, 500);
                return;
            }
        }
        window.print();
    }
}

// Share Functionality (if needed in future)
function shareArticle(title, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            url: url
        }).catch(console.error);
    } else {
        // Fallback: copy to clipboard
        navigator.clipboard.writeText(url).then(() => {
            // Show success message
            showNotification('تم نسخ الرابط إلى الحافظة');
        }).catch(console.error);
    }
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed`;
    notification.style.cssText = `
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    notification.innerHTML = `
        <i class="bi bi-check-circle me-2"></i>
        ${message}
        <button type="button" class="btn-close" onclick="this.parentElement.remove()"></button>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// Performance Monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log(`Page load time: ${perfData.loadEventEnd - perfData.loadEventStart}ms`);
        }, 0);
    });
}

