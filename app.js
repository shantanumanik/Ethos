document.addEventListener('DOMContentLoaded', () => {
    // Add simple mock alert for search button click
    const searchBtn = document.querySelector('.search-icon-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            alert('Search functionality coming soon!');
        });
    }

    // Toggle favorite button state
    const favoriteBtns = document.querySelectorAll('.favorite-btn');
    favoriteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering card click
            if (btn.style.color === 'red') {
                btn.style.color = 'white';
                btn.innerText = '♡';
            } else {
                btn.style.color = 'red';
                btn.innerText = '♥';
            }
        });
    });

    // Mock category click interaction
    const categoryItems = document.querySelectorAll('.category-item');
    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            categoryItems.forEach(i => i.style.opacity = '0.6');
            item.style.opacity = '1';
        });
    });
});