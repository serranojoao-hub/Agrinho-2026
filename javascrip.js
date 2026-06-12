// 1. MENU MOBILE (ABRIR E FECHAR O MENU HAMBÚRGUER)
const mobileMenuBtn = document.getElementById('mobile-menu');
const navList = document.getElementById('nav-list');

mobileMenuBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
    mobileMenuBtn.classList.toggle('toggle');
});

// Fechar o menu automaticamente ao clicar em qualquer link (melhora a experiência no celular)
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navList.classList.remove('active');
    });
});

// 2. NAVEGAÇÃO ATIVA (DESTACA O LINK NO MENU CONFORME VOCÊ ROLA A PÁGINA)
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        // Verifica qual seção está visível na tela
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// 3. INTERAÇÃO DOS CARDS DE SERVIÇOS (DIRECIONAMENTO INTELIGENTE PARA O WHATSAPP)
const botoesContratar = document.querySelectorAll('.btn-contratar');
const numeroTelefone = "5544991083352"; // Seu WhatsApp informado

botoesContratar.forEach(botao => {
    botao.addEventListener('click', (e) => {
        // Pega o nome do plano direto do atributo do botão HTML
        const nomePlano = e.target.getAttribute('data-plano');
        
        // Mensagem customizada automática
        const textoMensagem = `Olá João! Gostaria de receber mais informações e detalhes sobre o *Plano ${nomePlano}* que vi no site Agro Forte e Sustentável.`;
        const urlWhatsapp = `https://wa.me{numeroTelefone}?text=${encodeURIComponent(textoMensagem)}`;
        
        // Efeito visual rápido para o usuário saber que o clique funcionou
        e.target.innerText = "Direcionando...";
        e.target.style.opacity = "0.7";
        
        // Abre o WhatsApp em uma nova aba após 600 milissegundos
        setTimeout(() => {
            window.open(urlWhatsapp, '_blank');
            e.target.innerText = "Solicitar";
            e.target.style.opacity = "1";
        }, 600);
    });
});
