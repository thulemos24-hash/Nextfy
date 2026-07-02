/* =========================================================
   Nextfy - JavaScript
   Troque o número abaixo pelo WhatsApp oficial da Nextfy.
   Exemplo: 5534999999999
   ========================================================= */

const NEXTFY_WHATSAPP_NUMBER = "5533999329833";

const body = document.body;
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id], header[id]");
const revealItems = document.querySelectorAll(".reveal");
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const contactForm = document.querySelector("[data-contact-form]");
const toast = document.querySelector("[data-toast]");
const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => {
        toast.classList.remove("show");
    }, 4200);
}

if (menuToggle) {
    menuToggle.addEventListener("click", () => {
        const isOpen = body.classList.toggle("menu-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        body.classList.remove("menu-open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});

function updateActiveMenu() {
    const scrollPosition = window.scrollY + 130;

    sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (scrollPosition >= top && scrollPosition < top + height) {
            navLinks.forEach((link) => {
                link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
        }
    });
}

window.addEventListener("scroll", updateActiveMenu);
updateActiveMenu();

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");

        projectCards.forEach((card) => {
            const shouldShow = filter === "all" || card.dataset.category === filter;
            card.classList.toggle("hide", !shouldShow);
        });
    });
});

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const nome = String(formData.get("nome") || "").trim();
        const empresa = String(formData.get("empresa") || "").trim();
        const servico = String(formData.get("servico") || "").trim();
        const mensagem = String(formData.get("mensagem") || "").trim();

        if (!nome || !empresa || !servico) {
            showToast("Preencha nome, empresa e serviço de interesse.");
            return;
        }

        const text = `Olá, Nextfy! Meu nome é ${nome}.\n\nEmpresa/nicho: ${empresa}\nServiço de interesse: ${servico}\nMensagem: ${mensagem || "Gostaria de solicitar um orçamento."}`;
        const encodedText = encodeURIComponent(text);

        if (NEXTFY_WHATSAPP_NUMBER === "5500000000000") {
            showToast("Antes de publicar, troque o número do WhatsApp no arquivo script.js.");
            return;
        }

        window.open(`https://wa.me/${NEXTFY_WHATSAPP_NUMBER}?text=${encodedText}`, "_blank", "noopener,noreferrer");
        contactForm.reset();
        showToast("Mensagem preparada com sucesso.");
    });
}
