const menuOpen = document.querySelector('#menu-open');
const menuClose = document.querySelector('#menu-close');
const menuPanel = document.querySelector('#menu-panel');
const menuItems = document.querySelector('#menu-panel li');

const menuOptions = {
    duration:800,
    easing:'ease',
    fill:'forwards',
};

function openMenu() {
    menuPanel.animate({translate: ['100vw', 0]}, menuOptions);
    menuItems.forEach((menuItem, index) => {
        menuItem.animate(
            {
                opacity: [0, 1],
                translate: ['2rem', 0],
            },
            {
                duration:2400,
                delay:300 * index,
                easing: 'ease',
                fill: 'forwards',
            }
        );
    });
};

//메뉴 닫기
function closeMenu() {
    menuPanel.animate(
        {translate: [0, '100vw']}, menuOptions
    );
    menuItems.forEach((menuItem)=> {
        menuItem.animate({opacity: [1, 0]}, menuOptions);
    });
};
menuOpen.addEventListener('click', openMenu);
menuClose.addEventListener('click', closeMenu);

