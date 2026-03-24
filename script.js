/**
 * UNITED CHURCH OF THE NAZARENE
 * MAIN JAVASCRIPT FILE
 * Version: 2.0
 */

// ========================================
// DOM CONTENT LOADED - INITIALIZE EVERYTHING
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    'use strict';
    
    // Initialize all functions
    initParticles();
    initAOS();
    initNavigation();
    initCountdownTimer();
    initServiceCountdown();
    initForms();
    initVideoModals();
    initBackToTop();
    initLazyLoading();
    initSocialShare();
    initGallery();
    initDarkMode();
    initGivingButtons();
    initPrayerWall();
    initCalendar();
    initNewsletterForm();
    initEventModal();
    initEventDateHelpers();
});

// ========================================
// CONFIGURATION
// ========================================
const CONFIG = {
    easterDate: '2026-03-29',
    phoneNumber: '+256 XXX XXX XXX',
    email: 'info@unitednazarene.org',
    churchLocation: {
        lat: 0.313611,
        lng: 32.582496,
        address: '123 Faith Avenue, Kampala, Uganda'
    }
};

// Sample prayer requests
let prayerRequests = [
    {
        id: 1,
        name: 'Anonymous',
        request: 'Please pray for my family during this difficult time.',
        date: '2026-03-10',
        anonymous: true,
        prayerCount: 12
    },
    {
        id: 2,
        name: 'Sarah',
        request: 'Prayers for healing and strength.',
        date: '2026-03-09',
        anonymous: false,
        prayerCount: 8
    },
    {
        id: 3,
        name: 'Michael',
        request: 'Guidance in career decisions.',
        date: '2026-03-08',
        anonymous: false,
        prayerCount: 5
    }
];

// ========================================
// 1. PARTICLES.JS INITIALIZATION
// ========================================
function initParticles() {
    if (typeof particlesJS === 'undefined') return;
    
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ['#2A4B7C', '#C6A43F', '#ffffff']
            },
            shape: {
                type: ['circle', 'triangle']
            },
            opacity: {
                value: 0.5,
                random: true
            },
            size: {
                value: 3,
                random: true
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#2A4B7C',
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 2
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                }
            }
        },
        retina_detect: true
    });
}

// ========================================
// 2. AOS INITIALIZATION
// ========================================
function initAOS() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false,
            offset: 50,
            disable: window.innerWidth < 768
        });
    }
}

// ========================================
// 3. NAVIGATION
// ========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section[id$="-page"]');

    // Sticky navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            mobileOverlay.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    // Close menu when clicking overlay
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }

    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            navigateToSection(targetId);
            closeMobileMenu();
        });
    });

    // Handle browser back/forward
    window.addEventListener('popstate', () => {
        setActivePageFromHash();
    });

    // Set active page from URL hash
    setActivePageFromHash();

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateToSection(targetId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active-section');
        });

        // Show target section
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.add('active-section');
            
            // Refresh AOS
            setTimeout(() => {
                if (window.AOS) AOS.refresh();
            }, 100);
        }

        // Update active link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === targetId) {
                link.classList.add('active');
            }
        });

        // Update URL hash
        history.pushState(null, null, targetId);
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function setActivePageFromHash() {
        const hash = window.location.hash || '#home-page';
        const activeLink = document.querySelector(`.nav-menu a[href="${hash}"]`);
        if (activeLink) {
            activeLink.click();
        }
    }
}

// ========================================
// 4. COUNTDOWN TIMER (Easter)
// ========================================
function initCountdownTimer() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;

    const targetDate = new Date(CONFIG.easterDate).getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = targetDate - now;

        if (distance < 0) {
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            
            const messageEl = document.querySelector('.event-description');
            if (messageEl) {
                messageEl.innerHTML = '🎉 Happy Easter! Join us for our celebration service today! 🎉';
            }
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = formatTimeUnit(days);
        document.getElementById('hours').textContent = formatTimeUnit(hours);
        document.getElementById('minutes').textContent = formatTimeUnit(minutes);
        document.getElementById('seconds').textContent = formatTimeUnit(seconds);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// ========================================
// 5. NEXT SERVICE COUNTDOWN
// ========================================
function initServiceCountdown() {
    const countdownEl = document.getElementById('nextServiceCountdown');
    if (!countdownEl) return;

    function getNextService() {
        const now = new Date();
        const day = now.getDay(); // 0 = Sunday, 3 = Wednesday
        const hour = now.getHours();

        let nextService = new Date(now);

        // Find next Sunday service
        if (day === 0) {
            if (hour < 9) {
                nextService.setHours(9, 0, 0, 0);
            } else if (hour < 12) {
                nextService.setHours(12, 0, 0, 0);
            } else {
                nextService.setDate(now.getDate() + 7);
                nextService.setHours(9, 0, 0, 0);
            }
        } else {
            // Days until next Sunday
            const daysUntilSunday = (7 - day) % 7;
            nextService.setDate(now.getDate() + daysUntilSunday);
            nextService.setHours(9, 0, 0, 0);
        }

        return nextService;
    }

    function updateServiceCountdown() {
        const now = new Date().getTime();
        const nextService = getNextService().getTime();
        const distance = nextService - now;

        if (distance < 0) {
            countdownEl.textContent = 'Service in progress';
            return;
        }

        const hours = Math.floor(distance / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

        countdownEl.textContent = `${hours}h ${minutes}m`;
    }

    updateServiceCountdown();
    setInterval(updateServiceCountdown, 60000);
}

// ========================================
// 6. FORM HANDLING
// ========================================
function initForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactSubmit);
        
        document.getElementById('name')?.addEventListener('input', validateName);
        document.getElementById('email')?.addEventListener('input', validateEmail);
        document.getElementById('message')?.addEventListener('input', validateMessage);
    }

    // Prayer form
    const prayerForm = document.getElementById('prayerForm');
    if (prayerForm) {
        prayerForm.addEventListener('submit', handlePrayerSubmit);
        
        document.getElementById('prayerRequest')?.addEventListener('input', validatePrayerRequest);
    }
}

function handleContactSubmit(e) {
    e.preventDefault();
    
    if (validateName() && validateEmail() && validateMessage()) {
        const submitBtn = document.getElementById('contactSubmit');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            const successEl = document.getElementById('contactSuccess');
            successEl.style.display = 'block';
            e.target.reset();
            
            setTimeout(() => {
                successEl.style.display = 'none';
            }, 5000);

            console.log('Contact form submitted:', {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            });
        }, 1500);
    }
}

function handlePrayerSubmit(e) {
    e.preventDefault();
    
    if (validatePrayerRequest()) {
        const submitBtn = document.getElementById('prayerSubmit');
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            const successEl = document.getElementById('prayerSuccess');
            successEl.style.display = 'block';
            
            // Add to prayer wall
            const name = document.getElementById('prayerName').value || 'Anonymous';
            const request = document.getElementById('prayerRequest').value;
            const anonymous = document.getElementById('prayerAnonymous')?.checked || false;
            
            addPrayerRequest(name, request, anonymous);
            
            e.target.reset();
            
            setTimeout(() => {
                successEl.style.display = 'none';
            }, 5000);
        }, 1500);
    }
}

function validateName() {
    const input = document.getElementById('name');
    const error = document.getElementById('nameError');
    if (!input || !error) return false;

    const value = input.value.trim();
    if (value.length < 2) {
        error.textContent = 'Name must be at least 2 characters';
        input.classList.add('error');
        return false;
    }

    error.textContent = '';
    input.classList.remove('error');
    return true;
}

function validateEmail() {
    const input = document.getElementById('email');
    const error = document.getElementById('emailError');
    if (!input || !error) return false;

    const value = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(value)) {
        error.textContent = 'Please enter a valid email address';
        input.classList.add('error');
        return false;
    }

    error.textContent = '';
    input.classList.remove('error');
    return true;
}

function validateMessage() {
    const input = document.getElementById('message');
    const error = document.getElementById('messageError');
    if (!input || !error) return false;

    const value = input.value.trim();
    if (value.length < 10) {
        error.textContent = 'Message must be at least 10 characters';
        input.classList.add('error');
        return false;
    }

    error.textContent = '';
    input.classList.remove('error');
    return true;
}

function validatePrayerRequest() {
    const input = document.getElementById('prayerRequest');
    const error = document.getElementById('prayerError');
    if (!input || !error) return false;

    const value = input.value.trim();
    if (value.length < 10) {
        error.textContent = 'Please enter a meaningful prayer request (at least 10 characters)';
        input.classList.add('error');
        return false;
    }

    error.textContent = '';
    input.classList.remove('error');
    return true;
}

// ========================================
// 7. VIDEO MODALS
// ========================================
function initVideoModals() {
    const videoElements = document.querySelectorAll('[data-video]');
    const modal = document.getElementById('videoModal');
    const frame = document.getElementById('videoFrame');
    const closeBtn = document.querySelector('.video-modal .close-modal');

    videoElements.forEach(el => {
        el.addEventListener('click', function(e) {
            if (e.target.tagName === 'A' || e.target.closest('a') || e.target.classList.contains('btn')) {
                return;
            }
            
            const videoUrl = this.dataset.video;
            if (videoUrl) {
                openVideoModal(videoUrl);
            }
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', closeVideoModal);
    }

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.style.display === 'block') {
            closeVideoModal();
        }
    });

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeVideoModal();
        }
    });

    function openVideoModal(url) {
        const embedUrl = convertToEmbedUrl(url);
        frame.src = embedUrl;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closeVideoModal() {
        frame.src = '';
        modal.style.display = 'none';
        document.body.style.overflow = '';
    }

    function convertToEmbedUrl(url) {
        let videoId = '';
        
        if (url.includes('youtu.be/')) {
            videoId = url.split('youtu.be/')[1].split('?')[0];
        } else if (url.includes('watch?v=')) {
            videoId = url.split('watch?v=')[1].split('&')[0];
        } else if (url.includes('embed/')) {
            return url;
        }
        
        return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
    }
}

// ========================================
// 8. BACK TO TOP BUTTON
// ========================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// 9. LAZY LOADING IMAGES
// ========================================
function initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        }, { rootMargin: '50px' });

        images.forEach(img => imageObserver.observe(img));
    } else {
        // Fallback
        images.forEach(img => img.classList.add('loaded'));
    }
}

// ========================================
// 10. SOCIAL MEDIA SHARE
// ========================================
function initSocialShare() {
    const shareButtons = document.querySelectorAll('.share-sermon, .social-icon[data-share]');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            
            const platform = button.dataset.share;
            const title = button.dataset.title || document.title;
            const url = button.dataset.url || window.location.href;
            
            shareContent(platform, title, url);
        });
    });
}

function shareContent(platform, title, url) {
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    
    let shareUrl = '';
    
    switch(platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
            break;
        case 'instagram':
            copyToClipboard(url);
            showToast('Link copied to clipboard!');
            return;
        case 'youtube':
            window.open('https://youtube.com/@UnitedNazarene', '_blank');
            return;
        default:
            // Web Share API if available
            if (navigator.share) {
                navigator.share({
                    title: title,
                    url: url
                }).catch(console.error);
                return;
            }
            copyToClipboard(url);
            showToast('Link copied to clipboard!');
            return;
    }
    
    if (shareUrl) {
        window.open(shareUrl, 'Share', 'width=600,height=400');
    }
}

// ========================================
// 11. GALLERY INTERACTIONS
// ========================================
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img) {
                const modal = document.getElementById('videoModal');
                const frame = document.getElementById('videoFrame');
                frame.src = img.src;
                modal.style.display = 'block';
            }
        });
    });
}

// ========================================
// 12. DARK MODE TOGGLE
// ========================================
function initDarkMode() {
    const toggle = document.getElementById('darkModeToggle');
    if (!toggle) return;

    // Check for saved preference
    const darkMode = localStorage.getItem('darkMode') === 'true';
    if (darkMode) {
        document.body.classList.add('dark-mode');
        toggle.innerHTML = '<i class="fas fa-sun"></i>';
    }

    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('darkMode', isDark);
        toggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });
}

// ========================================
// 13. GIVING BUTTONS
// ========================================
function initGivingButtons() {
    const amountBtns = document.querySelectorAll('.amount-btn');
    
    amountBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentElement.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Update custom amount if exists
            const customInput = this.closest('.giving-card')?.querySelector('.custom-amount input');
            if (customInput) {
                customInput.value = this.dataset.amount;
            }
        });
    });
}

function processDonation(type) {
    const card = event.target.closest('.giving-card');
    const amount = card?.querySelector('.amount-btn.active')?.dataset.amount || 
                   card?.querySelector('.custom-amount input')?.value;
    
    if (!amount) {
        alert('Please select or enter an amount');
        return;
    }

    // Simulate payment processing
    showToast(`Processing ${type} donation of $${amount}...`);
    
    setTimeout(() => {
        showToast('Thank you for your generous donation!');
    }, 2000);
}

// ========================================
// 14. PRAYER WALL
// ========================================
function initPrayerWall() {
    renderPrayerWall();
}

function renderPrayerWall() {
    const wall = document.getElementById('prayerWall');
    if (!wall) return;

    wall.innerHTML = `
        <div class="prayer-requests">
            ${prayerRequests.map(prayer => `
                <div class="prayer-item" data-id="${prayer.id}">
                    <p><strong>${prayer.anonymous ? 'Anonymous' : prayer.name}</strong> prayed:</p>
                    <p>"${prayer.request}"</p>
                    <div class="meta">
                        <span>${formatDate(prayer.date)}</span>
                        <span><i class="fas fa-pray"></i> ${prayer.prayerCount} prayers</span>
                        <button class="pray-btn" onclick="prayForRequest(${prayer.id})">Pray</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function addPrayerRequest(name, request, anonymous) {
    const newPrayer = {
        id: prayerRequests.length + 1,
        name: name,
        request: request,
        date: new Date().toISOString().split('T')[0],
        anonymous: anonymous,
        prayerCount: 0
    };
    
    prayerRequests.unshift(newPrayer);
    renderPrayerWall();
    showToast('Prayer request added to the wall');
}

function prayForRequest(id) {
    const prayer = prayerRequests.find(p => p.id === id);
    if (prayer) {
        prayer.prayerCount++;
        renderPrayerWall();
        showToast('You prayed for this request');
    }
}

// ========================================
// 15. CALENDAR
// ========================================
function initCalendar() {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) return;

    renderCalendar(new Date());
}

function renderCalendar(date) {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) return;

    const year = date.getFullYear();
    const month = date.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    
    const daysInMonth = lastDay.getDate();
    const startDay = firstDay.getDay();

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    let html = `
        <div class="calendar-header">
            <button onclick="changeMonth(-1)">&lt;</button>
            <h3>${monthNames[month]} ${year}</h3>
            <button onclick="changeMonth(1)">&gt;</button>
        </div>
        <div class="calendar-weekdays">
            <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div>
            <div>Thu</div><div>Fri</div><div>Sat</div>
        </div>
        <div class="calendar-days">
    `;

    // Empty cells for days before month starts
    for (let i = 0; i < startDay; i++) {
        html += '<div class="calendar-day empty"></div>';
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        // Check if this date has events (you can add your own event checking logic here)
        const hasEvent = checkIfDateHasEvent(dateStr);
        
        html += `<div class="calendar-day ${hasEvent ? 'has-event' : ''}" onclick="showEventsForDate('${dateStr}')">${day}</div>`;
    }

    html += '</div>';
    calendarEl.innerHTML = html;
}

function checkIfDateHasEvent(dateStr) {
    // Add your own logic to check if a date has events
    // For demo purposes, we'll return true for some dates
    const eventDates = ['2026-03-15', '2026-03-18', '2026-03-20', '2026-03-21', '2026-03-29'];
    return eventDates.includes(dateStr);
}

function changeMonth(delta) {
    const calendarEl = document.getElementById('calendar');
    if (!calendarEl) return;

    const currentHeader = calendarEl.querySelector('h3')?.textContent;
    if (currentHeader) {
        const [month, year] = currentHeader.split(' ');
        const date = new Date(`${month} 1, ${year}`);
        date.setMonth(date.getMonth() + delta);
        renderCalendar(date);
    }
}

function showEventsForDate(dateStr) {
    // You can implement this to show events for a specific date
    showToast(`Viewing events for ${formatDate(dateStr)}`);
}

// ========================================
// 16. NEWSLETTER FORM
// ========================================
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = form.querySelector('input[type="email"]')?.value;
        if (email) {
            showToast('Thanks for subscribing! Check your email to confirm.');
            form.reset();
        }
    });
}

// ========================================
// 17. MINISTRY DETAILS
// ========================================
function showMinistryDetails(ministry) {
    const modal = document.getElementById('ministryModal');
    const details = document.getElementById('ministryDetails');
    
    const ministryInfo = {
        children: {
            title: 'Children\'s Ministry',
            description: 'Our Children\'s Ministry nurtures young hearts with Bible stories, games, and activities in a safe, loving environment. We meet every Sunday at 10:30 AM. Ages 4-11 welcome!',
            contact: 'Contact Pastor Esther for more information.'
        },
        youth: {
            title: 'Youth Ministry',
            description: 'Engaging young people with relevant teaching, worship, and community service opportunities. Fridays at 6:30 PM. Ages 12-18.',
            contact: 'Contact Pastor Paul for more information.'
        },
        women: {
            title: 'Women\'s Ministry',
            description: 'Building community through Bible study, prayer, and fellowship events designed for women. Tuesdays at 10:00 AM.',
            contact: 'Contact Pastor Martha for more information.'
        },
        men: {
            title: 'Men\'s Ministry',
            description: 'Men gathering for breakfast, discipleship, and service projects in the community. Saturdays at 8:00 AM.',
            contact: 'Contact Reverend John for more information.'
        },
        worship: {
            title: 'Worship Team',
            description: 'Leading our congregation in worship through music. Rehearsals Thursdays at 7:00 PM. Open to musicians and vocalists.',
            contact: 'Contact Pastor Martha to audition.'
        },
        outreach: {
            title: 'Outreach Ministry',
            description: 'Serving our community through food distribution, visiting the elderly, and local missions. Various times throughout the month.',
            contact: 'Contact the church office to get involved.'
        }
    };

    const info = ministryInfo[ministry] || {
        title: 'Ministry',
        description: 'Information coming soon.',
        contact: 'Please contact the church office for more details.'
    };

    details.innerHTML = `
        <h2>${info.title}</h2>
        <p>${info.description}</p>
        <p><strong>${info.contact}</strong></p>
        <button class="btn btn-primary" onclick="closeMinistryModal()">Close</button>
    `;

    modal.style.display = 'block';
}

function closeMinistryModal() {
    const modal = document.getElementById('ministryModal');
    modal.style.display = 'none';
}

// ========================================
// 18. MAP FUNCTIONS
// ========================================
function openMaps() {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONFIG.churchLocation.address)}`;
    window.open(url, '_blank');
}

function showPhoneNumber() {
    showToast(`Phone number: ${CONFIG.phoneNumber}`);
}

// ========================================
// 19. CALENDAR INTEGRATION
// ========================================
function addToCalendar(title, dateTime) {
    let startDate;
    
    // Handle different date formats
    if (dateTime.includes('T')) {
        startDate = new Date(dateTime);
    } else {
        // For recurring events, we need to calculate the next occurrence
        startDate = calculateNextDate(dateTime);
    }
    
    const endDate = new Date(startDate.getTime() + (2 * 60 * 60 * 1000)); // 2 hours later
    
    const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatGoogleCalendarDate(startDate)}/${formatGoogleCalendarDate(endDate)}&details=${encodeURIComponent('Church event at United Church of the Nazarene')}&location=${encodeURIComponent(CONFIG.churchLocation.address)}`;
    
    window.open(googleCalendarUrl, '_blank');
}

function calculateNextDate(dayType) {
    const now = new Date();
    const result = new Date(now);
    
    if (dayType === 'Sunday') {
        const daysUntilSunday = (7 - now.getDay()) % 7;
        result.setDate(now.getDate() + daysUntilSunday);
        result.setHours(9, 0, 0, 0);
    } else if (dayType === 'Wednesday') {
        const daysUntilWednesday = (3 - now.getDay() + 7) % 7;
        result.setDate(now.getDate() + daysUntilWednesday);
        result.setHours(14, 0, 0, 0);
    } else if (dayType === 'Friday') {
        const daysUntilFriday = (5 - now.getDay() + 7) % 7;
        result.setDate(now.getDate() + daysUntilFriday);
        result.setHours(18, 30, 0, 0);
    }
    
    return result;
}

// ========================================
// 20. EVENT DATE HELPERS
// ========================================
function initEventDateHelpers() {
    // Make helper functions available globally
    window.getNextSundayDate = function() {
        return 'Sunday';
    };
    
    window.getNextWednesdayDate = function() {
        return 'Wednesday';
    };
    
    window.getNextFridayDate = function() {
        return 'Friday';
    };
}

// ========================================
// 21. EVENT MODAL
// ========================================
function initEventModal() {
    const modal = document.getElementById('eventModal');
    const closeBtn = document.querySelector('.close-event-modal');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

function showEventDetails(eventId) {
    // You can implement this to show event details
    showToast('Event details coming soon!');
}

// ========================================
// 22. HELPER FUNCTIONS
// ========================================
function formatTimeUnit(unit) {
    return unit < 10 ? '0' + unit : unit;
}

function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
}

function formatGoogleCalendarDate(date) {
    return date.toISOString().replace(/-|:|\.\d+/g, '');
}

function copyToClipboard(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #2A4B7C, #C6A43F);
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        z-index: 3000;
        animation: slideInUp 0.3s ease;
        box-shadow: 0 8px 20px rgba(0,0,0,0.2);
        font-weight: 500;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// Add toast animation if not exists
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translate(-50%, 100%);
            opacity: 0;
        }
        to {
            transform: translate(-50%, 0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);