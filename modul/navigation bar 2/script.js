document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const listItems = document.querySelectorAll('.list-item');
    const indicator = document.querySelector('.indicator');
    const searchInput = document.querySelector('.search-input');

    function moveIndicator(activeIndex) {
        const itemWidth = listItems[0].offsetWidth;
        const indicatorWidth = indicator.offsetWidth;
        
        const indicatorPosition = (activeIndex * itemWidth) + (itemWidth / 2) - (indicatorWidth / 2);

        indicator.style.transform = `translateX(${indicatorPosition}px)`;

        listItems.forEach(item => item.classList.remove('active'));
        listItems[activeIndex].classList.add('active');
    }

    listItems.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            e.preventDefault();

            moveIndicator(index);

            if (item.classList.contains('search-item')) {
                setTimeout(() => {
                    searchInput.focus();
                }, 300); 
            } else {
                searchInput.blur(); 
            }
        });
    });
    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && searchInput.value.trim() !== '') {
            event.preventDefault();
            alert(`Anda mencari: "${searchInput.value}"`);
            searchInput.value = '';
            moveIndicator(0); 
        }
    });

    const initialActiveIndex = Array.from(listItems).findIndex(item => item.classList.contains('active'));
    if (initialActiveIndex !== -1) {
        setTimeout(() => moveIndicator(initialActiveIndex), 10);
    }
});
