const upbtn = document.querySelector('.go-up-btn');
let scrollValue = 0;
document.addEventListener('scroll', () => {
    scrollValue = window.scrollY;
    if (scrollValue > 100) {
        upbtn.classList.add('go-up-btn--visible');
    } else {
        upbtn.classList.remove('go-up-btn--visible');
    }
});
