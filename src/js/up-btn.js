const upbtn = document.querySelector('.go-up-btn');
console.log(document.body.scrollHeight, window.innerHeight);
document.addEventListener('scroll', () => {
    if (document.body.scrollHeight > window.innerHeight) {
        upbtn.classList.add = 'go-up-btn--visible';
    } else {
        upbtn.classList.remove = 'go-up-btn--visible';
    }
});
