/*querySelectorAll('.nav-link') pega todos os links do menu.
Ao clicar em um link, o código primeiro remove a classe ativo de todos os links e depois adiciona ativo apenas no que foi clicado.*/

const links = document.querySelectorAll('.nav-link');

links.forEach((link) => {
    link.addEventListener('click', () => {
        links.forEach((item) => item.classList.remove('ativo'));
        link.classList.add('ativo');
    });
});