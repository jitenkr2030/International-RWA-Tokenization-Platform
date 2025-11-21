// Pricing Page JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all pricing page features
    initializePricingToggle();
    initializeFAQ();
    initializeSmoothScrolling();
    initializeAnimations();
    initializeContactForm();
    initializeStatsCounter();
});

// Pricing Toggle (Monthly/Annual)
function initializePricingToggle() {
    const toggle = document.getElementById('pricingToggle');
    if (!toggle) return;

    toggle.addEventListener('change', function() {
        const monthlyPrices = document.querySelectorAll('.monthly-price');
        const annualPrices = document.querySelectorAll('.annual-price');
        
        if (this.checked) {
            // Show annual prices
            monthlyPrices.forEach(price => price.style.display = 'none');
            annualPrices.forEach(price => price.style.display = 'flex');
        } else {
            // Show monthly prices
            monthlyPrices.forEach(price => price.style.display = 'flex');
            annualPrices.forEach(price => price.style.display = 'none');
        }
    });
}

// FAQ Accordion
function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// Smooth Scrolling for Navigation
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations
function initializeAnimations() {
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

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.pricing-card, .value-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Contact Form Handling
function initializeContactForm() {
    const contactButtons = document.querySelectorAll('.cta-button');
    
    contactButtons.forEach(button => {
        if (button.textContent.includes('Consultation') || 
            button.textContent.includes('Started') || 
            button.textContent.includes('Demo')) {
            
            button.addEventListener('click', function(e) {
                e.preventDefault();
                handleContactRequest(this);
            });
        }
    });
}

function handleContactRequest(button) {
    const buttonText = button.textContent;
    let subject = '';
    let message = '';
    
    if (buttonText.includes('Consultation')) {
        subject = 'Free Consultation Request';
        message = 'I would like to schedule a free consultation to discuss my RWA tokenization needs.';
    } else if (buttonText.includes('Started')) {
        subject = 'Package Selection Request';
        message = 'I am interested in learning more about your RWA tokenization packages.';
    } else if (buttonText.includes('Demo')) {
        subject = 'Demo Request';
        message = 'I would like to schedule a personalized demo of your RWA platform.';
    }
    
    // Create email link
    const email = 'sales@rwaglobal.com';
    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(`${message}\n\nPlease contact me at your earliest convenience.\n\nBest regards`);
    
    const mailtoLink = `mailto:${email}?subject=${emailSubject}&body=${emailBody}`;
    
    // Also try WhatsApp as backup
    const whatsappNumber = '+971501234567';
    const whatsappMessage = encodeURIComponent(`${subject}\n\n${message}`);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
    
    // Show options to user
    showContactOptions(mailtoLink, whatsappLink);
}

function showContactOptions(emailLink, whatsappLink) {
    const modal = document.createElement('div');
    modal.className = 'contact-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>How would you like to get in touch?</h3>
            <div class="contact-options">
                <a href="${emailLink}" class="contact-option email">
                    <i class="fas fa-envelope"></i>
                    <span>Send Email</span>
                </a>
                <a href="${whatsappLink}" target="_blank" class="contact-option whatsapp">
                    <i class="fab fa-whatsapp"></i>
                    <span>WhatsApp</span>
                </a>
            </div>
            <button class="close-modal">×</button>
        </div>
    `;
    
    // Add modal styles
    const modalStyles = `
        .contact-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 1000;
        }
        .modal-content {
            background: white;
            padding: 2rem;
            border-radius: 12px;
            text-align: center;
            max-width: 400px;
            width: 90%;
            position: relative;
        }
        .contact-options {
            display: flex;
            gap: 1rem;
            margin: 1.5rem 0;
        }
        .contact-option {
            flex: 1;
            padding: 1rem;
            border: 2px solid #e5e7eb;
            border-radius: 8px;
            text-decoration: none;
            color: #374151;
            transition: all 0.3s ease;
        }
        .contact-option:hover {
            border-color: #2563eb;
            background: #f8fafc;
        }
        .contact-option i {
            font-size: 1.5rem;
            margin-bottom: 0.5rem;
            display: block;
        }
        .contact-option.email i {
            color: #2563eb;
        }
        .contact-option.whatsapp i {
            color: #25d366;
        }
        .close-modal {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: #6b7280;
        }
        .close-modal:hover {
            color: #374151;
        }
    `;
    
    // Add styles to head if not already added
    if (!document.querySelector('#modal-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'modal-styles';
        styleSheet.textContent = modalStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(modal);
    
    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Animated Stats Counter
function initializeStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    stats.forEach(stat => {
        observer.observe(stat);
    });
}

function animateNumber(element) {
    const text = element.textContent;
    const hasPlus = text.includes('+');
    const hasPercent = text.includes('%');
    const hasB = text.includes('B');
    const hasM = text.includes('M');
    const hasK = text.includes('K');
    
    let targetNumber = parseFloat(text.replace(/[^\d.]/g, ''));
    let currentNumber = 0;
    let increment = targetNumber / 100;
    let timer;
    
    const timerFunction = () => {
        currentNumber += increment;
        if (currentNumber >= targetNumber) {
            currentNumber = targetNumber;
            clearInterval(timer);
        }
        
        let displayNumber = Math.floor(currentNumber);
        if (targetNumber >= 1) {
            displayNumber = Math.floor(currentNumber).toLocaleString();
        } else {
            displayNumber = currentNumber.toFixed(1);
        }
        
        let displayText = displayNumber;
        if (hasB) displayText += 'B';
        if (hasM) displayText += 'M';
        if (hasK) displayText += 'K';
        if (hasPercent) displayText += '%';
        if (hasPlus) displayText += '+';
        
        element.textContent = displayText;
    };
    
    timer = setInterval(timerFunction, 20);
}

// Package Selection Handler
function selectPackage(packageName, price) {
    const subject = `Package Selection: ${packageName}`;
    const message = `I am interested in the ${packageName} package (${price}). Please provide more details and next steps.`;
    
    const email = 'sales@rwaglobal.com';
    const emailSubject = encodeURIComponent(subject);
    const emailBody = encodeURIComponent(`${message}\n\nPlease contact me with detailed information about this package.\n\nBest regards`);
    
    const mailtoLink = `mailto:${email}?subject=${emailSubject}&body=${emailBody}`;
    
    // Show confirmation and open email client
    showPackageSelection(packageName, mailtoLink);
}

function showPackageSelection(packageName, emailLink) {
    const notification = document.createElement('div');
    notification.className = 'package-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <h4>Package Selected: ${packageName}</h4>
            <p>Opening your email client to send the inquiry...</p>
            <div class="notification-actions">
                <a href="${emailLink}" class="notification-button primary">Send Email</a>
                <button class="notification-button secondary" onclick="this.parentElement.parentElement.parentElement.remove()">Cancel</button>
            </div>
        </div>
    `;
    
    // Add notification styles
    const notificationStyles = `
        .package-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            animation: slideIn 0.3s ease;
        }
        @keyframes slideIn {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
        }
        .notification-content {
            padding: 1.5rem;
            text-align: center;
            min-width: 300px;
        }
        .notification-content i {
            color: #10b981;
            font-size: 2rem;
            margin-bottom: 1rem;
        }
        .notification-content h4 {
            color: #1f2937;
            margin-bottom: 0.5rem;
        }
        .notification-content p {
            color: #6b7280;
            margin-bottom: 1.5rem;
        }
        .notification-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }
        .notification-button {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-weight: 500;
            text-decoration: none;
            display: inline-block;
        }
        .notification-button.primary {
            background: #2563eb;
            color: white;
        }
        .notification-button.secondary {
            background: #e5e7eb;
            color: #374151;
        }
    `;
    
    if (!document.querySelector('#notification-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'notification-styles';
        styleSheet.textContent = notificationStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(notification);
    
    // Auto-open email client after 2 seconds
    setTimeout(() => {
        window.location.href = emailLink;
    }, 2000);
    
    // Auto-remove after 10 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 10000);
}

// Update CTA button handlers to use package selection
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to pricing card CTAs
    const ctaButtons = document.querySelectorAll('.pricing-card .cta-button');
    
    ctaButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            const card = this.closest('.pricing-card');
            const packageName = card.querySelector('.card-header h3').textContent;
            const price = card.querySelector('.price .amount').textContent;
            
            selectPackage(packageName, price);
        });
    });
});

// Live Chat Widget (placeholder)
function initializeLiveChat() {
    const chatButton = document.createElement('div');
    chatButton.className = 'live-chat-button';
    chatButton.innerHTML = `
        <i class="fas fa-comments"></i>
        <span>Chat with us</span>
    `;
    
    // Add chat button styles
    const chatStyles = `
        .live-chat-button {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: #2563eb;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
            display: flex;
            align-items: center;
            gap: 0.5rem;
            font-weight: 500;
            z-index: 999;
            transition: all 0.3s ease;
        }
        .live-chat-button:hover {
            background: #1d4ed8;
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
        }
        .live-chat-button i {
            font-size: 1.25rem;
        }
    `;
    
    if (!document.querySelector('#chat-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'chat-styles';
        styleSheet.textContent = chatStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(chatButton);
    
    // Click handler for chat
    chatButton.addEventListener('click', function() {
        const whatsappLink = 'https://wa.me/+971501234567?text=Hello, I would like to know more about your RWA tokenization packages.';
        window.open(whatsappLink, '_blank');
    });
}

// Initialize live chat after page load
setTimeout(initializeLiveChat, 3000);