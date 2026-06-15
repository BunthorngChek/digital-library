
const menuItems = document.querySelectorAll('.menu li');
const sections = document.querySelectorAll('.section');

menuItems.forEach(item => {
    item.addEventListener('click', () => {

        menuItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        sections.forEach(sec => sec.classList.remove('active'));

        document
            .getElementById(item.dataset.target)
            .classList.add('active');
    });
});

document.getElementById("backBtn").addEventListener("click", function () {
    window.history.back();
});
