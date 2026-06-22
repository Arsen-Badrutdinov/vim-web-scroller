const SCROLL_AMOUNT = 100;

document.addEventListener('keydown', (e) => {
    // Игнорируем нажатия, если пользователь печатает в инпут
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable) {
        return;
    }

    let scrolled = false;

    switch (e.key) {
        case 'j':
            window.scrollBy({ top: SCROLL_AMOUNT, behavior: 'smooth' });
            scrolled = true;
            break;
        case 'k':
            window.scrollBy({ top: -SCROLL_AMOUNT, behavior: 'smooth' });
            scrolled = true;
            break;
        case 'h':
            window.scrollBy({ left: -SCROLL_AMOUNT, behavior: 'smooth' });
            scrolled = true;
            break;
        case 'l':
            window.scrollBy({ left: SCROLL_AMOUNT, behavior: 'smooth' });
            scrolled = true;
            break;
    }

    if (scrolled) {
        // e.preventDefault(); // Можно раскомментировать, если мешает дефолтное поведение
    }
});
