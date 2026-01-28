// Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('AI Teacher Dashboard Loaded');
    
    // Simulate loading courses
    loadCourses();
    
    // Add interactivity to buttons
    setupButtons();
    
    // Add smooth scrolling
    setupSmoothScroll();
});

function loadCourses() {
    const coursesList = document.getElementById('coursesList');
    if (!coursesList) return;
    
    // Simulate API call
    setTimeout(() => {
        console.log('Courses loaded');
    }, 500);
}

function setupButtons() {
    const continueButtons = document.querySelectorAll('.btn-continue');
    
    continueButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseName = this.closest('.dashboard-item').querySelector('strong').textContent;
            alert(`Starting: ${courseName}\n\nThis will open the course content.`);
        });
    });
    
    // Course items click
    const courseItems = document.querySelectorAll('.course-item');
    courseItems.forEach(item => {
        item.addEventListener('click', function() {
            const courseName = this.querySelector('span').textContent;
            const status = this.querySelector('.course-status').textContent;
            
            if (status === 'Locked') {
                alert(`⚠️ ${courseName} is locked.\nPlease complete prerequisites first.`);
            } else {
                alert(`✅ ${courseName} is available.\nOpening course...`);
            }
        });
    });
}

function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Add animation on scroll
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

// Observe all cards
document.querySelectorAll('.card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add search functionality (if needed)
function searchCourses(query) {
    const courses = document.querySelectorAll('.course-item');
    courses.forEach(course => {
        const text = course.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            course.style.display = 'flex';
        } else {
            course.style.display = 'none';
        }
    });
}

// Export for use in other scripts
window.dashboardFunctions = {
    searchCourses
};
