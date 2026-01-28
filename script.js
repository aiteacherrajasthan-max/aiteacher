// Simple interactive functionality
document.addEventListener('DOMContentLoaded', function() {
    const clickBtn = document.getElementById('clickBtn');
    let clickCount = 0;
    
    clickBtn.addEventListener('click', function() {
        clickCount++;
        this.textContent = `Clicked ${clickCount} time${clickCount !== 1 ? 's' : ''}!`;
        
        // Add a fun animation
        this.style.transform = 'scale(1.1)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
    
    console.log('Website loaded successfully!');
});
