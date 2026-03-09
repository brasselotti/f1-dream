$(document).ready(function(){
    $('#carrossel-img').slick({
        autoplay: true,
        autoplaySpeed: 2000,
        fade: true,
    })
});

document.getElementById("botao-menu").addEventListener("click", () => {
    document.getElementById("menu-nav").classList.toggle("ativo");
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 640) {
        const nav = document.querySelector('nav');
        nav.classList.remove('ativo');
    }
});

const btn = document.getElementById('btn-topo');
const header = document.querySelector('.container-header')
const alturaHeader = header.clientHeight;

window.addEventListener('scroll', function() {
    const posicaoAtual = window.scrollY;

    if (posicaoAtual > alturaHeader) {
        exibirBtn();
    } else {
        ocultarBtn();
    }
});

function exibirBtn() {
    const btn = document.querySelector('#btn-topo');
    btn.classList.add('btn--ativo');
}

function ocultarBtn() {
    const btn = document.querySelector('#btn-topo');
    btn.classList.remove('btn--ativo');
}

btn.addEventListener('click', function() {
    console.log('Clicou no botão para voltar ao topo.');
    window.scrollTo({top:0,behavior:'smooth'})
})