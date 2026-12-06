// Upstream Technology — interações mínimas, sem dependências.
document.documentElement.classList.add('js');

const WHATSAPP_NUMERO = '5512992262582';

// Menu mobile
const toggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

if (toggle && menu) {
    const setOpen = (open) => {
        menu.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.querySelector('.menu-toggle-label').textContent = open ? 'Fechar' : 'Menu';
    };

    toggle.addEventListener('click', () => {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    menu.addEventListener('click', (event) => {
        if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
            setOpen(false);
            toggle.focus();
        }
    });
}

// Mensagem pronta para o WhatsApp
const mensagem = document.getElementById('mensagem');
const cta = document.getElementById('whatsapp-cta');
const opcoes = document.querySelectorAll('input[name="assunto"]');

const montarMensagem = (assunto) =>
    `Olá! Vim pelo site da Upstream Technology e quero conversar sobre ${assunto}.`;

const atualizar = () => {
    const escolhida = document.querySelector('input[name="assunto"]:checked');
    if (!escolhida || !mensagem || !cta) return;
    const texto = montarMensagem(escolhida.value);
    mensagem.textContent = texto;
    cta.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(texto)}`;
};

opcoes.forEach((opcao) => opcao.addEventListener('change', atualizar));
atualizar();

// Ano no rodapé
const ano = document.getElementById('ano');
if (ano) ano.textContent = String(new Date().getFullYear());
