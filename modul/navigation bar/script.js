document.addEventListener('DOMContentLoaded', () => {

    lucide.createIcons();

    const menuItems = document.querySelectorAll('.menu-item');
    const searchItem = document.querySelector('.search-item');
    const searchInput = document.querySelector('.search-input');

    const removeActiveClasses = () => {
        menuItems.forEach(item => {
            item.classList.remove('active');
        });
    };

    menuItems.forEach(item => {
        item.addEventListener('click', (event) => {
            event.preventDefault();

            removeActiveClasses();

            item.classList.add('active');

            if (item.classList.contains('search-item')) {
                setTimeout(() => {
                    searchInput.focus();
                }, 150);
            }
        });
    });

    searchInput.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' && searchInput.value.trim() !== '') {
            event.preventDefault(); 
            alert(`Anda mencari: "${searchInput.value}"`);
            searchInput.value = '';
            searchItem.classList.remove('active');
            menuItems[0].classList.add('active');
        }
    });
});
