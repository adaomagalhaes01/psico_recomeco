document.addEventListener('DOMContentLoaded', () => {
    // Initialize AOS
    if (typeof AOS !== 'undefined') {
        AOS.init({
            once: true,
            offset: 50,
            duration: 800,
            easing: 'ease-in-out',
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const drawerContent = document.getElementById('mobile-drawer-content');
    const closeBtn = document.getElementById('close-drawer-btn');
    const drawerLinks = drawer?.querySelectorAll('a');

    function openDrawer() {
        if (!drawer) return;
        drawer.classList.remove('opacity-0', 'pointer-events-none');
        drawerContent.classList.remove('translate-x-full');
    }

    function closeDrawer() {
        if (!drawer) return;
        drawer.classList.add('opacity-0', 'pointer-events-none');
        drawerContent.classList.add('translate-x-full');
    }

    if (mobileBtn) mobileBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (drawer) {
        drawer.addEventListener('click', (e) => {
            if (e.target === drawer) closeDrawer();
        });
    }
    if (drawerLinks) {
        drawerLinks.forEach(link => {
            link.addEventListener('click', closeDrawer);
        });
    }
});

// Global Modal Functions
window.openModal = function() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.remove('hidden');
    } else {
        alert("Área de marcação em construção.");
    }
}

window.closeModal = function() {
    const modal = document.getElementById('booking-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Form handling
document.addEventListener('DOMContentLoaded', () => {
    // Modal Form
    const modalForm = document.getElementById('modal-form');
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                id: Date.now(),
                nome: document.getElementById('m-nome').value,
                telefone: document.getElementById('m-telefone').value,
                email: document.getElementById('m-email').value,
                servico: document.getElementById('m-servico').value,
                data: document.getElementById('m-data').value,
                status: 'Pendente'
            };
            
            const consultas = JSON.parse(localStorage.getItem('psico_consultas') || '[]');
            consultas.push(data);
            localStorage.setItem('psico_consultas', JSON.stringify(consultas));
            
            document.getElementById('modal-success').classList.remove('hidden');
            setTimeout(() => {
                closeModal();
                modalForm.reset();
                document.getElementById('modal-success').classList.add('hidden');
            }, 2000);
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                id: Date.now(),
                nome: document.getElementById('c-nome').value,
                telefone: document.getElementById('c-telefone').value,
                email: document.getElementById('c-email').value,
                mensagem: document.getElementById('c-mensagem').value,
                data: new Date().toLocaleDateString()
            };
            
            const mensagens = JSON.parse(localStorage.getItem('psico_mensagens') || '[]');
            mensagens.push(data);
            localStorage.setItem('psico_mensagens', JSON.stringify(mensagens));
            
            alert('Mensagem enviada com sucesso! Entraremos em contacto em breve.');
            contactForm.reset();
        });
    }
});
