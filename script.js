/* MODO CLARO */

document.getElementById("modo").onclick = function() {
    document.body.classList.toggle("claro");
};

/* BARRA DE PROGRESSO */

window.onscroll = function() {

    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;

    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    let scrolled = (winScroll / height) * 100;

    document.getElementById("barra").style.width = scrolled + "%";
};

/* ANIMAÇÃO AO ROLAR */

let sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(sec => {

        let top = window.scrollY;

        let offset = sec.offsetTop - 400;

        if(top > offset) {
            sec.classList.add("aparecer");
        }
    });
});