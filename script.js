// ==========================================
// Navigation
// ==========================================
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll effect for navbar
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ==========================================
// Gallery Filter
// ==========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.dataset.filter;
        
        galleryItems.forEach(item => {
            if (filter === 'all' || item.dataset.category === filter) {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ==========================================
// Lightbox
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
let currentImageIndex = 0;
let galleryImages = [];

galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
        galleryImages = Array.from(document.querySelectorAll('.gallery-item[style="display: block"] img')) ||
                       Array.from(document.querySelectorAll('.gallery-item img'));
        const clickedImg = item.querySelector('img');
        currentImageIndex = Array.from(document.querySelectorAll('.gallery-item img')).indexOf(clickedImg);
        lightboxImage.src = clickedImg.src;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
});

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

lightboxPrev.addEventListener('click', () => {
    const allImages = document.querySelectorAll('.gallery-item img');
    currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
    lightboxImage.src = allImages[currentImageIndex].src;
});

lightboxNext.addEventListener('click', () => {
    const allImages = document.querySelectorAll('.gallery-item img');
    currentImageIndex = (currentImageIndex + 1) % allImages.length;
    lightboxImage.src = allImages[currentImageIndex].src;
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') lightboxPrev.click();
        if (e.key === 'ArrowRight') lightboxNext.click();
    }
});

// ==========================================
// Reviews Slider
// ==========================================
const reviewsSlider = document.querySelector('.reviews-slider');
const prevReview = document.getElementById('prevReview');
const nextReview = document.getElementById('nextReview');
const reviewCards = document.querySelectorAll('.review-card');

let scrollPosition = 0;
const cardWidth = 380;

prevReview.addEventListener('click', () => {
    scrollPosition = Math.max(0, scrollPosition - cardWidth);
    reviewsSlider.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
    });
});

nextReview.addEventListener('click', () => {
    const maxScroll = reviewsSlider.scrollWidth - reviewsSlider.clientWidth;
    scrollPosition = Math.min(maxScroll, scrollPosition + cardWidth);
    reviewsSlider.scrollTo({
        left: scrollPosition,
        behavior: 'smooth'
    });
});

// Auto-scroll reviews
let autoScrollInterval;
function startAutoScroll() {
    autoScrollInterval = setInterval(() => {
        const maxScroll = reviewsSlider.scrollWidth - reviewsSlider.clientWidth;
        if (scrollPosition >= maxScroll) {
            scrollPosition = 0;
        } else {
            scrollPosition += cardWidth;
        }
        reviewsSlider.scrollTo({
            left: scrollPosition,
            behavior: 'smooth'
        });
    }, 5000);
}

reviewsSlider.addEventListener('mouseenter', () => clearInterval(autoScrollInterval));
reviewsSlider.addEventListener('mouseleave', startAutoScroll);
startAutoScroll();

// ==========================================
// Contact Form
// ==========================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Show success message
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<span>Sending...</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="spinner"><circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="20"><animate attributeName="stroke-dashoffset" dur="1s" values="60;0" repeatCount="indefinite"/></circle></svg>';
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        submitBtn.innerHTML = '<span>Message Sent!</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>';
        submitBtn.style.background = '#28a745';
        
        setTimeout(() => {
            contactForm.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = '';
        }, 3000);
    }, 1500);
});

// ==========================================
// AI Chatbot
// ==========================================
const chatWidget = document.getElementById('chatWidget');
const chatToggle = document.getElementById('chatToggle');
const chatWindow = document.getElementById('chatWindow');
const chatClose = document.getElementById('chatClose');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');
const quickReplies = document.getElementById('quickReplies');
const chatBadge = document.getElementById('chatBadge');

// Toggle chat window
chatToggle.addEventListener('click', () => {
    chatWindow.classList.toggle('active');
    if (chatWindow.classList.contains('active')) {
        chatBadge.style.display = 'none';
        chatInput.focus();
    }
});

chatClose.addEventListener('click', () => {
    chatWindow.classList.remove('active');
});

// Quick replies
quickReplies.querySelectorAll('.quick-reply').forEach(btn => {
    btn.addEventListener('click', () => {
        const message = btn.dataset.message;
        sendMessage(message);
    });
});

// Send message on button click
chatSend.addEventListener('click', () => {
    const message = chatInput.value.trim();
    if (message) {
        sendMessage(message);
    }
});

// Send message on Enter key
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const message = chatInput.value.trim();
        if (message) {
            sendMessage(message);
        }
    }
});

// AI Chatbot responses
const chatbotResponses = {
    greetings: [
        "Hello! 👋 Welcome to Alisa Mehndi Art! How can I help you today?",
        "Hi there! 😊 I'm here to assist you with all your mehndi needs. What would you like to know?",
        "Welcome! 🌸 Thanks for reaching out! How can I assist you?"
    ],
    services: {
        answer: "I offer the following services:\n\n🌸 **Bridal Mehndi** - Full hand & feet designs starting from PKR 15,000\n\n💫 **Arabic Mehndi** - Elegant designs starting from PKR 3,000\n\n✨ **Indian Mehndi** - Intricate patterns starting from PKR 5,000\n\n🌺 **Pakistani Mehndi** - Traditional designs starting from PKR 4,000\n\n🎉 **Party Events** - Group bookings from PKR 2,000/person\n\n💝 **Custom Designs** - Unique creations starting from PKR 3,500\n\nWould you like to book a service?",
        keywords: ['service', 'offer', 'provide', 'what do', 'types', 'kinds']
    },
    pricing: {
        answer: "Here's our pricing breakdown:\n\n🌸 **Bridal Mehndi:** PKR 15,000 - 50,000\n💫 **Arabic Mehndi:** PKR 3,000 - 8,000\n✨ **Indian Mehndi:** PKR 5,000 - 15,000\n🌺 **Pakistani Mehndi:** PKR 4,000 - 12,000\n🎉 **Party Events:** PKR 2,000 per person\n💝 **Custom Designs:** PKR 3,500+\n\n*Prices vary based on design complexity and coverage area. Would you like to get a personalized quote?*",
        keywords: ['price', 'cost', 'charge', 'fee', 'expensive', 'cheap', 'rate', 'bridal', 'arabic', 'indian']
    },
    booking: {
        answer: "To book an appointment, you can:\n\n📱 **WhatsApp:** +92 300 1234567\n📧 **Email:** alisa.mehndi@gmail.com\n📝 **Form:** Fill out the contact form on our website\n\nPlease provide:\n• Your name & contact details\n• Preferred service type\n• Event date\n• Any special design requests\n\nI'll get back to you within 24 hours! 🎉",
        keywords: ['book', 'appointment', 'schedule', 'reserve', 'how to', 'contact']
    },
    location: {
        answer: "📍 I'm based in **Karachi, Pakistan** and provide services at:\n\n• Home appointments\n• Wedding venues\n• Event halls\n• Hotels\n\nTravel charges may apply for locations outside Karachi. Would you like to schedule a meeting?",
        keywords: ['location', 'where', 'address', 'karachi', 'area', 'available']
    },
    duration: {
        answer: "The time depends on the design complexity:\n\n⏱️ **Arabic Designs:** 1-2 hours\n⏱️ **Indian/Pakistani:** 2-4 hours\n⏱️ **Bridal (Full):** 4-8 hours\n⏱️ **Party Events:** Varies by number of people\n\nI always take breaks and ensure you're comfortable throughout the session! 😊",
        keywords: ['how long', 'time', 'duration', 'hours', 'minutes', 'take']
    },
    care: {
        answer: "🌿 **Mehndi Care Tips:**\n\n1️⃣ Leave the paste on for 6-8 hours (longer = darker)\n2️⃣ Avoid water for the first 12 hours\n3️⃣ Use lemon juice & sugar mixture for darker color\n4️⃣ Avoid soap and oil for 24 hours\n5️⃣ Moisturize with mustard/coconut oil after removal\n6️⃣ The color deepens over 2-3 days\n\n✨ Pro tip: Apply Vicks or heat for darker color!",
        keywords: ['care', 'maintain', 'after', 'tips', 'how to', 'keep', 'last', 'dark', 'color']
    },
    custom: {
        answer: "Absolutely! 🎨 I love creating custom designs!\n\nYou can share:\n• Reference images\n• Your own sketches\n• Theme ideas (wedding, birthday, Eid, etc.)\n• Names or quotes to include\n\nI'll work with you to create a unique design that perfectly matches your vision! 💫",
        keywords: ['custom', 'own', 'design', 'special', 'unique', 'personal', 'my idea']
    },
    availability: {
        answer: "My working hours are:\n\n🕙 **10:00 AM - 10:00 PM** (Daily)\n\nFor weddings and special events, I'm available on weekends and can accommodate evening appointments.\n\n📅 **Tip:** Book at least 1-2 weeks in advance, especially during wedding season!\n\nWould you like to check availability for a specific date?",
        keywords: ['available', 'time', 'when', 'schedule', 'open', 'working hours', 'days']
    },
    about: {
        answer: "Hi! I'm **Alisa Parveen**, a passionate mehndi artist with 8+ years of experience.\n\n🎓 Trained in various mehndi styles\n💼 Served 500+ happy brides\n🌟 Specialized in Arabic, Indian, Pakistani & fusion designs\n\nI believe every design tells a story and should make you feel beautiful! 💖",
        keywords: ['about', 'who', 'alisa', 'artist', 'experience', 'you']
    },
    thank: [
        "You're welcome! 😊 Is there anything else I can help you with?",
        "Happy to help! 🌸 Feel free to ask if you have more questions.",
        "My pleasure! 💫 Let me know if you need any more information!"
    ],
    goodbye: [
        "Thank you for chatting! 🌺期待下次再见!",
        "Take care! 💝期待下次再见!",
        "Goodbye! 🌸期待下次再见!"
    ],
    default: [
        "I'm not sure I understand. 🤔 Could you rephrase that? Here are some things I can help with:\n• Our services & pricing\n• Booking an appointment\n• Mehndi care tips\n• Custom design requests",
        "Hmm, I didn't catch that. 😅 Try asking about:\n• Services we offer\n• Pricing details\n• How to book\n• Mehndi care tips",
        "I'd love to help! 💫 Could you ask about:\n• Available services\n• Pricing\n• Appointment booking\n• Design customization"
    ]
};

function getResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Check for greetings
    if (message.match(/^(hi|hello|hey|namaste|asalam|good morning|good afternoon|good evening)/gi)) {
        return chatbotResponses.greetings[Math.floor(Math.random() * chatbotResponses.greetings.length)];
    }
    
    // Check for thank you
    if (message.match(/thank|thanks|thx|appreciate|grateful/gi)) {
        return chatbotResponses.thank[Math.floor(Math.random() * chatbotResponses.thank.length)];
    }
    
    // Check for goodbye
    if (message.match(/bye|goodbye|see you|later|take care|byee/gi)) {
        return chatbotResponses.goodbye[Math.floor(Math.random() * chatbotResponses.goodbye.length)];
    }
    
    // Check for keywords in each category
    for (const [category, data] of Object.entries(chatbotResponses)) {
        if (typeof data === 'object' && data.keywords) {
            for (const keyword of data.keywords) {
                if (message.includes(keyword)) {
                    return data.answer;
                }
            }
        }
    }
    
    // Default response
    return chatbotResponses.default[Math.floor(Math.random() * chatbotResponses.default.length)];
}

function sendMessage(message) {
    // Add user message
    const userMsgDiv = document.createElement('div');
    userMsgDiv.className = 'message user-message';
    userMsgDiv.innerHTML = `
        <div class="message-content">
            <p>${message}</p>
        </div>
    `;
    chatMessages.appendChild(userMsgDiv);
    chatInput.value = '';
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Get and show bot response after delay
    setTimeout(() => {
        typingDiv.remove();
        const botMsgDiv = document.createElement('div');
        botMsgDiv.className = 'message bot-message';
        const response = getResponse(message);
        
        // Format the response for display
        const formattedResponse = response
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>')
            .replace(/([🌸💫✨🌺🎉💝📱📧📝⏱️🌿🎨📍🕙💖🌺🤔😊💫😅🌿🎨])/g, '<span style="font-size:18px">$1</span>');
        
        botMsgDiv.innerHTML = `
            <div class="message-content">
                <p>${formattedResponse}</p>
            </div>
            <span class="message-time">Just now</span>
        `;
        chatMessages.appendChild(botMsgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 1000 + Math.random() * 1000);
}

// ==========================================
// Scroll Animations
// ==========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    observer.observe(section);
});

// Add fadeInUp animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ==========================================
// Smooth Scroll for Anchor Links
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ==========================================
// Form Validation Feedback
// ==========================================
const inputs = document.querySelectorAll('.form-group input, .form-group select, .form-group textarea');

inputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value && input.checkValidity()) {
            input.style.borderColor = '#28a745';
        } else if (!input.checkValidity()) {
            input.style.borderColor = '#dc3545';
        }
    });
    
    input.addEventListener('focus', () => {
        input.style.borderColor = 'var(--primary)';
    });
});

// ==========================================
// Initialize
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Show first section
    document.querySelector('section').style.opacity = '1';
});
