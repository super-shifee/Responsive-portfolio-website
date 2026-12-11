let menuIcon=document.querySelector("#menu-Icon");
let navbar = document.querySelector('.navbar');
let sections = document.querySelectorAll('section[id]');
let navlinks = document.querySelectorAll('header nav a');


window.onscroll = () => {
    let scrollPosition = window.scrollY;

    sections.forEach(sec => {
        let start = sec.offsetTop - 150;
        let end = start + sec.offsetHeight;

        if (scrollPosition >= start && scrollPosition < end) {
            navlinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === '#' + sec.id);
            });
        }
    });
}

menuIcon.onclick = () =>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');

}
