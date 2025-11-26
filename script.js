// ===== DARK MODE TOGGLE FUNCTIONALITY =====
// Get the theme toggle button element
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// Check if user has a saved theme preference in browser storage
// If not, default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';

// Apply saved theme on page load
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
}

// Event listener for theme toggle button
themeToggle.addEventListener('click', () => {
    // Toggle dark mode class on body
    body.classList.toggle('dark-mode');
    
    // Check if dark mode is now active
    const isDarkMode = body.classList.contains('dark-mode');
    
    // Update icon based on current mode
    if (isDarkMode) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
        // Save preference to browser storage
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
        // Save preference to browser storage
        localStorage.setItem('theme', 'light');
    }
});

// ===== PROJECT LINK INTERACTIVITY =====
// Get all project link buttons
const projectLinks = document.querySelectorAll('.project-link');

// Add click event listener to each project link
projectLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Get project name from data attribute
        const projectName = e.currentTarget.getAttribute('data-project');
        
        // Show alert with project name
        alert(`🚀 Opening ${projectName}!\n\nThis is a demo portfolio. In a real portfolio, this would link to your actual project.`);
        
        // In a real portfolio, you would redirect to the project:
        // window.open('your-project-url-here', '_blank');
    });
});

// ===== SMOOTH SCROLLING FOR NAVIGATION (OPTIONAL ENHANCEMENT) =====
// This adds smooth scrolling if you add navigation links in the future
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

// ===== SCROLL ANIMATION (OPTIONAL ENHANCEMENT) =====
// Add a fade-in animation when sections come into view
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ===== CONSOLE MESSAGE (OPTIONAL FUN TOUCH) =====
// Display a message in the browser console for curious visitors
console.log('%c👋 Hello, curious developer!', 'color: #2563eb; font-size: 20px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio code!', 'color: #64748b; font-size: 14px;');
console.log('%cFeel free to reach out if you want to collaborate!', 'color: #64748b; font-size: 14px;');