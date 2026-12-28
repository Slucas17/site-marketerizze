/* ============================================================================
   MARKETERIZZE — JAVASCRIPT PRINCIPAL
   Organização por responsabilidade:
   1. Navegação e estado das páginas
   2. Idioma e conteúdo traduzido
   3. Portfólio, galerias e vídeos
   4. Formulário de contacto e mensagens de retorno
   5. Políticas de privacidade e cookies

   Nota de segurança: a chave abaixo é uma chave publicável (anon/publishable).
   Nunca incluir uma chave sb_secret_ ou service_role no código do navegador.
   ============================================================================ */
// -----------------------------------------------------------------------------
// 0. CONFIGURAÇÃO E ELEMENTOS GLOBAIS
// -----------------------------------------------------------------------------
// Integração pública do formulário com Supabase. Nunca coloque aqui uma chave sb_secret_ ou service_role.
const SUPABASE_URL = "https://btjcxljqhuqlhupdnevb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_vh-7iOZdnb7_25FG9GHiYQ_VeJixekE";
const toggle = document.querySelector(".toggle");
const nav = document.querySelector(".header nav");
const views = [...document.querySelectorAll("[data-page]")];
const viewLinks = [...document.querySelectorAll("[data-view]")];
const languageButtons = [...document.querySelectorAll("[data-lang]")];
// -----------------------------------------------------------------------------
// 1. NAVEGAÇÃO ENTRE PÁGINAS (SPA leve, sem framework)
// -----------------------------------------------------------------------------
// Os nomes internos das páginas são mantidos separados dos hashes públicos.
const routeAliases = { "Início": "home", "sobre": "sobre", "solucoes": "solucoes", "portfolio": "portfolio", "contato": "contato" };
const pageAliases = { home: "Início", inicio: "Início", "início": "Início", sobre: "sobre", solucoes: "solucoes", "soluções": "solucoes", portfolio: "portfolio", "portfólio": "portfolio", contato: "contato" };
function showView(name, updateHistory = true) {
    const normalized = pageAliases[String(name || "").toLowerCase()] || name;
    const target = views.find(view => view.dataset.page === normalized) || views[0];
    views.forEach(view => view.classList.toggle("active", view === target));
    viewLinks.forEach(link => {
        if (!link.closest("nav"))
            return;
        const active = link.dataset.view === target.dataset.page;
        link.classList.toggle("active", active);
        if (active)
            link.setAttribute("aria-current", "page");
        else
            link.removeAttribute("aria-current");
    });
    nav?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    const route = routeAliases[target.dataset.page] || target.dataset.page.toLowerCase();
    if (updateHistory && location.hash !== `#${route}`)
        history.pushState({ page: target.dataset.page }, "", `#${route}`);
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}
viewLinks.forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    showView(link.dataset.view);
}));
// Permite usar os botões voltar/avançar do navegador e abrir links diretos.
window.addEventListener("popstate", () => showView(location.hash.slice(1) || "home", false));
window.addEventListener("hashchange", () => {
    const route = location.hash.slice(1);
    if (route)
        showView(route, false);
});
toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
});
// Fecha o menu móvel ao tocar fora dele ou selecionar um link de navegação.
document.addEventListener("click", event => {
    if (!nav?.classList.contains("open"))
        return;
    if (nav.contains(event.target) || toggle?.contains(event.target))
        return;
    nav.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav?.classList.contains("open")) {
        nav.classList.remove("open");
        toggle?.setAttribute("aria-expanded", "false");
        toggle?.focus();
    }
});
// -----------------------------------------------------------------------------
// 2. DICIONÁRIO DE IDIOMAS
// -----------------------------------------------------------------------------
const translations = {
    "pt-BR": {
        nav: ["Início", "Sobre", "Soluções", "Portfólio", "Contato"], cta: "Vamos conversar?",
        title: "MARKETERIZZE | Sua equipe de marketing",
        hero: "Sua equipe<br>de <em>marketing.</em>", lead: "Você cuida do seu negócio.<br><strong>Nós cuidamos da sua comunicação.</strong>",
        desc: "Ajudamos empresas a pensar, organizar e desenvolver sua comunicação, reunindo estratégia, conteúdo, design, fotografia e vídeo em um só lugar.",
        special: "ESPECIALISTAS EM GESTÃO DE REDES SOCIAIS.", talk: "Vamos conversar", projects: "Conheça os nossos projetos",
        problemTitle: "Seu negócio tem muito a oferecer. <em>Sua comunicação precisa mostrar isso.</em>",
        problem1: "Administrar uma empresa já exige tempo, atenção e muitas decisões. Pensar no marketing, criar conteúdos, organizar as redes sociais e planejar campanhas não precisa ser mais uma preocupação.",
        problem2: "A MARKETERIZZE entra para assumir essa frente.", problem3: "Conhecemos o negócio, identificamos o que vale a pena comunicar e transformamos ideias e oportunidades em ações. Tudo com planejamento, criatividade e atenção ao que faz sentido para cada empresa.",
        izzeTitle: "Está na hora de<br><em>marketerizar</em> o seu negócio.", izzeNote: "A MARKETERIZZE reúne o pensamento estratégico e a execução criativa para colocar tudo em movimento.",
        areasTitle: "Um time completo<br><em>para a sua marca.</em>", areasDesc: "Uma comunicação consistente não acontece de forma isolada. Estratégia, comunicação e imagem precisam trabalhar juntas para apresentar o negócio com clareza, identidade e intenção.",
        processTitle: "Da ideia<br><em>à execução.</em>", processDesc: "Cada projeto começa com uma conversa e um entendimento real do negócio. A partir daí, organizamos o trabalho e colocamos as ideias em movimento.",
        aboutTitle: "Uma equipe com olhar estratégico e <em>espírito criativo.</em>",
        clientsTitle: "Negócios que fazem parte<br><em>da nossa trajetória.</em>", clientsDesc: "Empresas e projetos que confiaram na MARKETERIZZE para pensar, criar e desenvolver sua comunicação.",
        ctaTitle: "Você tem um negócio.<br>Nós temos ideias para<br><em>colocar em movimento.</em>",
        ctaDesc: "Está na hora de organizar sua comunicação, desenvolver novas ideias ou contar com uma equipe para cuidar do marketing?",
        ctaExtra: "Vamos conversar sobre seu negócio e entender como podemos trabalhar juntos.", brandline: "MARKETERIZZE seu negócio também.",
        aboutPageTitle: "Somos a sua <em>equipe de marketing.</em>",
        aboutText: [
            "Consolidada em Portugal em 2025, após uma trajetória iniciada em 2021, no Brasil, a agência foi fundada por Tayane Prim, publicitária e fotógrafa, a partir da união entre criatividade, estratégia, comunicação e produção visual.",
            "Mais do que oferecer serviços isolados, a MARKETERIZZE trabalha de forma integrada, acompanhando cada projeto desde a compreensão das necessidades do negócio até ao planejamento, à criação e à execução das ações de marketing.",
            "O nosso propósito é proporcionar às empresas o suporte de uma equipe de marketing completa, reunindo diferentes competências e soluções, sem que precisem necessariamente de manter uma estrutura interna para gerir sua comunicação.",
            "Acreditamos que uma comunicação eficaz não acontece por acaso. É construída com estratégia, criatividade, consistência e, acima de tudo, conhecimento sobre aquilo que torna cada negócio único."
        ],
        solutionsTitle: "Tudo o que seu negócio precisa <em>para se comunicar melhor.</em>",
        solutionsDesc: "Não trabalhamos com soluções isoladas sem olhar para o contexto. Entendemos o negócio, identificamos suas necessidades e reunimos as competências certas para desenvolver cada projeto.",
        solutionDescriptions: [
            ["Pensar antes de comunicar.", "Pensamos, planejamos e direcionamos ações de marketing alinhadas aos objetivos de cada negócio."],
            ["Dar voz, personalidade e consistência às marcas.", "Criamos mensagens, conteúdos e experiências que aproximam marcas e pessoas."],
            ["Transformar ideias e mensagens em experiências visuais.", "Construímos a expressão visual das marcas através de elementos gráficos, fotografia e produção audiovisual."],
            ["Acompanhar, analisar e otimizar.", "Acompanhamos a evolução das ações para entender o que funciona, identificar oportunidades e orientar os próximos passos."]
        ],
        solutionLists: [
            ["Estratégia estratégico de marketing", "Diagnóstico de comunicação", "Posicionamento de marca", "Estratégia de conteúdo e planejamento editorial", "Estruturação de campanhas", "Estratégias de presença digital", "Estratégia de ações comerciais"],
            ["Gestão de redes sociais", "Criação de conteúdos", "Copywriting", "Materiais institucionais", "Comunicação promocional", "Campanhas publicitárias", "Gestão de Meta Ads", "Websites e Landing Pages"],
            ["Identidade visual", "Direção de arte e universos visuais", "Design gráfico", "Fotografia profissional", "Captação e edição de vídeo profissional", "Captação mobile — conteúdos ágeis para redes sociais", "Cobertura social media de eventos", "Criação de banco de imagens proprietário"],
            ["Análise de desempenho", "Acompanhamento de indicadores", "Relatórios e leitura de resultados", "Otimização contínua", "Recomendações estratégicas"]
        ],
        contactTitle: "MARKETERIZZE<br>seu negócio <em>também.</em>",
        contactDesc: "Conte-nos sobre a sua empresa, os seus objetivos e os desafios que pretende superar. Vamos encontrar a melhor forma de marketerizar o seu negócio.",
        formLabels: ["Nome *", "Empresa / Marca *", "E-mail *", "Telefone (opcional)", "Serviço de interesse *", "Conte-nos sobre o projeto"],
        formOptions: ["Selecione", "Estratégia de marketing", "Gestão de redes sociais", "Criação de conteúdo", "Identidade visual e design", "Fotografia e vídeo", "Campanhas e Meta Ads", "Website ou Landing Page", "Outro projeto"],
        submit: "Enviar mensagem", consent: "Li e concordo com a <a href=\"#\" data-legal=\"privacy\">Política de Privacidade</a> e autorizo o tratamento dos meus dados para que a MARKETERIZZE possa responder a este contacto. *", footer: "Somos a sua equipe de Marketing.<br>Estratégia · Comunicação · Imagem"
    },
    en: {
        nav: ["Home", "About", "Services", "Portfolio", "Contact"], cta: "Let's talk?",
        title: "MARKETERIZZE | Your marketing team",
        hero: "Your marketing<br><em>team.</em>", lead: "You take care of your business.<br><strong>We take care of your communication.</strong>",
        desc: "We help businesses plan, organize and develop their communication, bringing strategy, content, design, photography and video together in one place.",
        special: "SPECIALISTS IN SOCIAL MEDIA MANAGEMENT.", talk: "Let's talk", projects: "Explore our projects",
        problemTitle: "Your business has a lot to offer. <em>Your communication should show it.</em>",
        problem1: "Running a business already takes time, focus and countless decisions. Marketing, content creation, social media and campaign planning shouldn't become another burden.",
        problem2: "MARKETERIZZE is here to take care of that.", problem3: "We get to know your business, identify what is worth communicating and turn ideas and opportunities into action — with planning, creativity and attention to what makes sense for each company.",
        izzeTitle: "It's time to<br><em>marketize</em> your business.", izzeNote: "MARKETERIZZE brings strategic thinking and creative execution together to get things moving.",
        areasTitle: "A complete team<br><em>for your brand.</em>", areasDesc: "Consistent communication doesn't happen in isolation. Strategy, communication and visuals need to work together to present your business with clarity, identity and purpose.",
        processTitle: "From idea<br><em>to execution.</em>", processDesc: "Every project starts with a conversation and a real understanding of your business. From there, we organize the work and bring ideas to life.",
        aboutTitle: "A team with strategic vision and a <em>creative spirit.</em>",
        clientsTitle: "Businesses that are part<br><em>of our journey.</em>", clientsDesc: "Companies and projects that trusted MARKETERIZZE to plan, create and develop their communication.",
        ctaTitle: "You have a business.<br>We have ideas to<br><em>get things moving.</em>",
        ctaDesc: "Ready to organize your communication, develop new ideas or have a team taking care of your marketing?",
        ctaExtra: "Let's talk about your business and find out how we can work together.", brandline: "MARKETERIZZE your business too.",
        aboutPageTitle: "Your <em>marketing team.</em>",
        aboutText: [
            "Established in Portugal in 2025, following a journey that began in Brazil in 2021, the agency was founded by Tayane Prim, an advertising professional and photographer, bringing together creativity, strategy, communication and visual production.",
            "More than offering standalone services, MARKETERIZZE works in an integrated way, accompanying each project from understanding business needs to planning, creation and execution of marketing actions.",
            "Our purpose is to provide businesses with the support of a complete marketing team, bringing together different skills and solutions without requiring them to maintain an in-house structure to manage their communication.",
            "We believe effective communication doesn't happen by chance. It is built with strategy, creativity, consistency and, above all, an understanding of what makes each business unique."
        ],
        solutionsTitle: "Everything your business needs <em>to communicate better.</em>",
        solutionsDesc: "We don't offer isolated solutions without looking at the bigger picture. We understand your business, identify its needs and bring together the right skills for each project.",
        solutionDescriptions: [
            ["Think before communicating.", "We plan and guide marketing actions aligned with each business's goals."],
            ["Give brands a voice, personality and consistency.", "We create messages, content and experiences that bring brands and people closer."],
            ["Turn ideas and messages into visual experiences.", "We build brand expression through graphic elements, photography and audiovisual production."],
            ["Monitor, analyse and optimise.", "We track the progress of actions to understand what works, identify opportunities and guide the next steps."]
        ],
        solutionLists: [
            ["Strategic marketing planning", "Communication audit", "Brand positioning", "Content strategy and editorial planning", "Campaign development", "Digital presence strategies", "Commercial action planning"],
            ["Social media management", "Content creation", "Copywriting", "Corporate materials", "Promotional communication", "Advertising campaigns", "Meta Ads management", "Websites and landing pages"],
            ["Visual identity", "Art direction and visual worlds", "Graphic design", "Professional photography", "Professional video production and editing", "Mobile content capture", "Social media event coverage", "Owned image bank creation"],
            ["Performance analysis", "KPI monitoring", "Reporting and results review", "Continuous optimisation", "Strategic recommendations"]
        ],
        contactTitle: "MARKETERIZZE<br>your business <em>too.</em>",
        contactDesc: "Tell us about your company, your goals and the challenges you want to overcome. Let's find the best way to marketize your business.",
        formLabels: ["Name *", "Company / Brand *", "Email *", "Phone (optional)", "Service of interest *", "Tell us about your project"],
        formOptions: ["Select", "Marketing strategy", "Social media management", "Content creation", "Visual identity and design", "Photography and video", "Campaigns and Meta Ads", "Website or landing page", "Other project"],
        submit: "Send message", consent: "I have read and agree to the <a href=\"#\" data-legal=\"privacy\">Privacy Policy</a> and consent to the processing of my data so MARKETERIZZE can respond to this enquiry. *", footer: "Your marketing team.<br>Strategy · Communication · Visuals"
    }
};
// Aplica textos, atributos e estado visual do idioma selecionado.
function setLanguage(lang) {
    const t = translations[lang] || translations["pt-BR"];
    document.documentElement.lang = lang;
    document.title = t.title;
    const set = (selector, value) => { const el = document.querySelector(selector); if (el && value !== undefined)
        el.innerHTML = value; };
    [...nav.querySelectorAll("a")].forEach((a, i) => a.textContent = t.nav[i]);
    document.querySelector(".navbtn").textContent = t.cta;
    set(".hero h1", t.hero);
    set(".hero .lead", t.lead);
    set(".hero .desc", t.desc);
    set(".specialist", t.special);
    set(".hero .actions a:first-child", t.talk);
    set(".hero .actions a:last-child", t.projects);
    set(".home-problem .two h2", t.problemTitle);
    const pp = document.querySelectorAll(".home-problem .two div p");
    [t.problem1, t.problem2, t.problem3].forEach((v, i) => { if (pp[i])
        pp[i].innerHTML = i === 1 ? `<strong>${v}</strong>` : v; });
    set(".home-izze h2", t.izzeTitle);
    set(".home-izze .muted", t.izzeNote);
    const actionCards = lang === "en" ? [
        ["ORGAN", "ize", "your strategy", "and communication"],
        ["UPDAT", "e", "your content", "and channels"],
        ["PROFESSIONAL", "ize", "your business", "image"],
        ["POTENTIAL", "ize", "your ideas and", "opportunities"]
    ] : [
        ["ORGAN", "ize", "sua estratégia", "e comunicação"],
        ["ATUAL", "ize", "seus conteúdos", "e canais"],
        ["PROFISSIONAL", "ize", "a imagem do", "seu negócio"],
        ["POTENCIAL", "ize", "suas ideias e", "oportunidades"]
    ];
    document.querySelectorAll(".home-izze .izze-list article").forEach((card, i) => {
        const a = actionCards[i];
        if (!a)
            return;
        card.querySelector("h3").innerHTML = `${a[0]}<span>${a[1]}</span>`;
        card.querySelector("p").innerHTML = `${a[2]}<br>${a[3]}`;
    });
    set(".home-areas .heading h2", t.areasTitle);
    set(".home-areas .heading p", t.areasDesc);
    ["Estratégia", "Comunicação", "Imagem"].forEach((v, i) => { const el = document.querySelector(`.pillar-grid .pillar:nth-child(${i + 1}) h3`); if (el)
        el.textContent = (lang === "en" ? ["Strategy", "Communication", "Visuals"][i] : v); });
    set(".home-process .two h2", t.processTitle);
    set(".home-process .two>p", t.processDesc);
    set(".home-about .two h2", t.aboutTitle);
    set(".clients h2", t.clientsTitle);
    set(".clients>p", t.clientsDesc);
    set(".contact-cta h2", t.ctaTitle);
    set(".contact-cta p:first-of-type", t.ctaDesc);
    set(".contact-cta p:nth-of-type(2)", t.ctaExtra);
    set(".contact-cta strong", t.brandline);
    set(".page-intro .two h2", t.aboutPageTitle);
    t.aboutText.forEach((v, i) => set(`.page-intro .two div p:nth-of-type(${i + 1})`, v));
    set(".solutions-page .heading h2", t.solutionsTitle);
    set(".solutions-page .heading p", t.solutionsDesc);
    t.solutionDescriptions.forEach((d, i) => { const card = document.querySelector(`.detailed-cards article:nth-child(${i + 1})`); if (card) {
        card.querySelector("h4").textContent = d[0];
        card.querySelector("p").textContent = d[1];
        card.querySelector("ul").innerHTML = t.solutionLists[i].map(x => `<li>${x}</li>`).join("");
    } });
    set(".page-contact h2", t.contactTitle);
    set(".page-contact .two>div p", t.contactDesc);
    document.querySelectorAll("#contactForm > label").forEach((label, i) => { const text = [...label.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim()); if (text)
        text.textContent = t.formLabels[i] + " "; });
    const countryCodeSelect = document.querySelector('[name="codigo_pais"]');
    if (countryCodeSelect) {
        countryCodeSelect.setAttribute("aria-label", lang === "en" ? "Country calling code" : "Código do país");
        // Atualiza o seletor personalizado a partir dos dados originais de cada país.
        // Não altera o texto das options do select nativo: isso evita rótulos duplicados.
        if (typeof renderCountryPicker === "function") renderCountryPicker();
    }
    const select = document.querySelector('[name="servico"]');
    if (select)
        select.innerHTML = t.formOptions.map((x, i) => `<option value="${i === 0 ? "" : x}">${x}</option>`).join("");
    const submit = document.querySelector("#contactForm button[type=\"submit\"]");
    if (submit)
        submit.textContent = t.submit;
    const consentCopy = document.querySelector("[data-consent-copy]");
    if (consentCopy)
        consentCopy.innerHTML = t.consent;
    set("footer .footer-main p", t.footer);
    languageButtons.forEach(b => { const active = b.dataset.lang === lang; b.classList.toggle("active", active); b.setAttribute("aria-pressed", String(active)); });
    try {
        localStorage.setItem("marketerizze-language", lang);
    }
    catch (e) { }
}
languageButtons.forEach(b => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

// Seletor internacional personalizado.
// A lista apresenta bandeira + nome completo + indicativo; o campo fechado
// apresenta apenas o indicativo. O select original permanece como fonte do valor
// enviado pelo formulário, mas não desenha a sua própria lista nativa.
const countryCodeSelect = document.querySelector('[name="codigo_pais"]');
let countryPickerRoot = null;
let countryPickerTrigger = null;
let countryPickerMenu = null;

function getCountryOptionLabel(option) {
    const language = document.documentElement.lang?.toLowerCase().startsWith("en") ? "en" : "pt";
    const countryName = language === "en" ? option.dataset.labelEn : option.dataset.labelPt;
    const flag = option.dataset.flag || "🌐";
    return { flag, countryName };
}

function closeCountryPicker() {
    if (!countryPickerMenu || !countryPickerTrigger) return;
    countryPickerMenu.hidden = true;
    countryPickerTrigger.setAttribute("aria-expanded", "false");
}

function renderCountryPicker() {
    if (!countryCodeSelect) return;

    if (!countryPickerRoot) {
        countryPickerRoot = document.createElement("div");
        countryPickerRoot.className = "country-picker";
        countryPickerTrigger = document.createElement("button");
        countryPickerTrigger.type = "button";
        countryPickerTrigger.className = "country-picker-trigger";
        countryPickerTrigger.setAttribute("aria-haspopup", "listbox");
        countryPickerTrigger.setAttribute("aria-expanded", "false");
        countryPickerMenu = document.createElement("div");
        countryPickerMenu.className = "country-picker-menu";
        countryPickerMenu.setAttribute("role", "listbox");
        countryPickerMenu.hidden = true;
        countryPickerRoot.append(countryPickerTrigger, countryPickerMenu);
        countryCodeSelect.insertAdjacentElement("afterend", countryPickerRoot);

        countryPickerTrigger.addEventListener("click", () => {
            const willOpen = countryPickerMenu.hidden;
            countryPickerMenu.hidden = !willOpen;
            countryPickerTrigger.setAttribute("aria-expanded", String(willOpen));
            if (willOpen) {
                const selected = countryPickerMenu.querySelector('[aria-selected="true"]');
                selected?.scrollIntoView({ block: "nearest" });
            }
        });
        countryPickerTrigger.addEventListener("keydown", event => {
            if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                countryPickerMenu.hidden = false;
                countryPickerTrigger.setAttribute("aria-expanded", "true");
                countryPickerMenu.querySelector('[aria-selected="true"]')?.focus();
            }
        });
        countryPickerMenu.addEventListener("keydown", event => {
            const items = [...countryPickerMenu.querySelectorAll("[role=option]")];
            const current = items.indexOf(document.activeElement);
            if (event.key === "Escape") {
                closeCountryPicker();
                countryPickerTrigger.focus();
            } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                const delta = event.key === "ArrowDown" ? 1 : -1;
                items[Math.max(0, Math.min(items.length - 1, current + delta))]?.focus();
            }
        });
        document.addEventListener("click", event => {
            if (countryPickerRoot && !countryPickerRoot.contains(event.target)) closeCountryPicker();
        });
    }

    countryPickerTrigger.textContent = countryCodeSelect.value || "+351";
    countryPickerTrigger.setAttribute("aria-label", document.documentElement.lang?.toLowerCase().startsWith("en") ? `Country calling code ${countryCodeSelect.value}` : `Indicativo ${countryCodeSelect.value}`);
    countryPickerMenu.replaceChildren();

    countryCodeSelect.querySelectorAll("option[data-label-pt]").forEach(option => {
        if (!option.dataset.flag) {
            const match = option.textContent.trim().match(/^[^\s]+/);
            option.dataset.flag = match ? match[0] : "🌐";
        }
        const { flag, countryName } = getCountryOptionLabel(option);
        const item = document.createElement("button");
        item.type = "button";
        item.className = "country-picker-option";
        item.setAttribute("role", "option");
        item.setAttribute("aria-selected", String(option.value === countryCodeSelect.value));
        item.textContent = `${flag} ${countryName} (${option.value})`;
        item.addEventListener("click", () => {
            countryCodeSelect.value = option.value;
            countryCodeSelect.dispatchEvent(new Event("change", { bubbles: true }));
            renderCountryPicker();
            closeCountryPicker();
            countryPickerTrigger.focus();
        });
        countryPickerMenu.append(item);
    });
}

if (countryCodeSelect) {
    countryCodeSelect.setAttribute("tabindex", "-1");
    countryCodeSelect.setAttribute("aria-hidden", "true");
    countryCodeSelect.addEventListener("change", renderCountryPicker);
    renderCountryPicker();
}
const initial = location.hash.slice(1) || "home";
showView(initial, false);
let saved = "pt-BR";
try {
    saved = localStorage.getItem("marketerizze-language") || saved;
}
catch (e) { }
setLanguage(saved);
// -----------------------------------------------------------------------------
// 3. PORTFÓLIO — pop-ups, álbum Borny47 e vídeos incorporados
// -----------------------------------------------------------------------------
// Os vídeos Sukarra e Frann usam a incorporação do Instagram até recebermos
// os ficheiros MP4. Quando os MP4 forem entregues, substituir os embeds por
// elementos <video> locais para remover totalmente a interface do Instagram.
const projects = {
    social: {
        category: "GESTÃO DE REDES SOCIAIS",
        title: "Gestão de redes sociais",
        description: "Planeamento e criação de conteúdos para apresentar marcas com consistência, personalidade e intenção.",
        images: ["assets/images/portfolio/social/capa.webp"]
    },
    identidade: {
        category: "IDENTIDADE VISUAL",
        title: "Identidade visual",
        description: "Construção de universos visuais e aplicações que dão forma à personalidade de cada marca.",
        images: [
            "assets/images/portfolio/identidade/capa.webp",
            "assets/images/portfolio/identidade/01.webp",
            "assets/images/portfolio/identidade/02.webp",
            "assets/images/portfolio/identidade/03.webp",
            "assets/images/portfolio/identidade/04.webp"
        ]
    },
    videos: {
        category: "VÍDEOS PROFISSIONAIS",
        title: "Produção e captação de vídeo",
        description: "Conteúdos audiovisuais pensados para aproximar marcas e pessoas através de histórias e experiências visuais.",
        // O modal deste projeto abre diretamente os vídeos, sem mostrar a capa como fotografia.
        images: [],
        // Os cinco vídeos são carregados diretamente do Google Drive.
        // Apenas o vídeo selecionado é atribuído ao elemento <video>,
        // mantendo os ficheiros de vídeo fora do repositório e do ZIP do site.
        videos: [
            "https://drive.google.com/uc?export=download&id=1WwbbayiSTFM4FmKGGmA_IDGnJHkBGakf",
            "https://drive.google.com/uc?export=download&id=1Vcm7S--L4fQMj9S1eZ2OD1jbXCEFOUlH",
            "https://drive.google.com/uc?export=download&id=1l3VykJndYaRWNltzgIT3YcLlNwmYKAXl",
            "https://drive.google.com/uc?export=download&id=1BJ_ZJZ1c3Ps3JEJY_-wQNe2LfTw4Q3tv",
            "https://drive.google.com/uc?export=download&id=16HhfN9HYhl2rhVO1oQO6czZBncjBuWr0"
        ]
    },
    website: {
        category: "WEBSITE",
        title: "Websites",
        description: "Experiências digitais que organizam a informação, reforçam a identidade da marca e facilitam o contacto.",
        images: [
            "assets/images/portfolio/website/capa.webp",
            "assets/images/portfolio/website/01.webp",
            "assets/images/portfolio/website/02.webp",
            "assets/images/portfolio/website/03.webp"
        ]
    },
    fotografia: {
        category: "FOTOGRAFIA PROFISSIONAL",
        title: "Fotografia profissional",
        description: "Imagens que valorizam produtos, espaços e marcas, criando uma presença visual mais forte e consistente.",
        images: [
            "assets/images/portfolio/fotografia/capa.webp",
            "assets/images/portfolio/fotografia/01.webp",
            "assets/images/portfolio/fotografia/02.webp",
            "assets/images/portfolio/fotografia/03.webp",
            "assets/images/portfolio/fotografia/04.webp",
            "assets/images/portfolio/fotografia/05.webp",
            "assets/images/portfolio/fotografia/06.webp"
        ]
    },
    design: {
        category: "DESIGN GRÁFICO",
        title: "Design gráfico e direção de arte",
        description: "Materiais gráficos e soluções visuais desenvolvidos para comunicar com clareza e coerência.",
        images: [
            "assets/images/portfolio/design/capa.webp",
            "assets/images/portfolio/design/01.webp",
            "assets/images/portfolio/design/02.webp",
            "assets/images/portfolio/design/03.webp",
            "assets/images/portfolio/design/04.webp",
            "assets/images/portfolio/design/05.webp"
        ]
    }
};
const modal = document.querySelector("#projectModal");
const gallery = document.querySelector("#modalGallery");
const galleryImage = document.querySelector("#modalGalleryImage");
const galleryVideo = document.querySelector("#modalGalleryVideo");
const galleryDrive = document.querySelector("#modalGalleryDrive");
const galleryVideoToggle = document.querySelector("#galleryVideoToggle");
const galleryDots = document.querySelector("#galleryDots");
const modalVideo = document.querySelector("#modalVideo");
let galleryImages = [];
let galleryVideos = [];
let galleryIndex = 0;
let galleryTimer = null;
let lastProjectTrigger = null;

function updateGalleryVideoToggle() {
    if (!galleryVideoToggle || !galleryVideo) return;
    const playing = !galleryVideo.paused && !galleryVideo.ended;
    galleryVideoToggle.classList.toggle("is-playing", playing);
    galleryVideoToggle.setAttribute("aria-label", playing ? "Pausar vídeo" : "Reproduzir vídeo");
    galleryVideoToggle.setAttribute("aria-pressed", playing ? "true" : "false");
    const icon = galleryVideoToggle.querySelector(".video-toggle-icon");
    if (icon) icon.textContent = playing ? "Ⅱ" : "▶";
}

galleryVideoToggle?.addEventListener("click", async () => {
    if (!galleryVideo || !galleryVideo.src) return;
    try {
        if (galleryVideo.paused || galleryVideo.ended) {
            await galleryVideo.play();
        } else {
            galleryVideo.pause();
        }
    } catch (error) {
        console.warn("Não foi possível reproduzir este vídeo:", error);
    }
    updateGalleryVideoToggle();
});

galleryImage?.addEventListener("load", () => {
    if (galleryImage.naturalWidth && galleryImage.naturalHeight) {
        const ratio = galleryImage.naturalWidth / galleryImage.naturalHeight;
        gallery.style.setProperty("--image-ratio", String(ratio));
    }
});

galleryVideo?.addEventListener("loadedmetadata", () => {
    if (galleryVideo.videoWidth && galleryVideo.videoHeight) {
        const ratio = galleryVideo.videoWidth / galleryVideo.videoHeight;
        gallery.style.setProperty("--video-ratio", String(ratio));
    }
    updateGalleryVideoToggle();
});
galleryVideo?.addEventListener("play", updateGalleryVideoToggle);
galleryVideo?.addEventListener("pause", updateGalleryVideoToggle);
galleryVideo?.addEventListener("ended", updateGalleryVideoToggle);
galleryVideo?.addEventListener("emptied", updateGalleryVideoToggle);

function renderProjectGallery() {
    if (!galleryImage || (!galleryImages.length && !galleryVideos.length)) return;

    const isVideoGallery = galleryVideos.length > 0;
    const items = isVideoGallery ? galleryVideos : galleryImages;

    if (isVideoGallery) {
        // O Google Drive não fornece um MP4 direto estável para a tag <video>.
        // Usamos o leitor incorporado do próprio Drive dentro do pop-up.
        galleryImage.hidden = true;
        galleryImage.style.display = "none";

        galleryVideo.pause();
        galleryVideo.removeAttribute("src");
        galleryVideo.load();
        galleryVideo.hidden = true;
        galleryVideo.style.display = "none";

        if (galleryDrive) {
            const driveUrl = galleryVideos[galleryIndex];
            const fileId = driveUrl.match(/[?&]id=([^&]+)/)?.[1]
                || driveUrl.match(/\/file\/d\/([^/?]+)/)?.[1];
            galleryDrive.hidden = false;
            galleryDrive.style.display = "block";
            galleryDrive.src = fileId
                ? `https://drive.google.com/file/d/${fileId}/preview`
                : driveUrl;
            galleryDrive.setAttribute("aria-label", `Vídeo ${galleryIndex + 1} de ${galleryVideos.length}`);
        }

        // O leitor incorporado tem controlos próprios de reprodução.
        if (galleryVideoToggle) galleryVideoToggle.hidden = true;
    } else {
        if (galleryDrive) {
            galleryDrive.src = "about:blank";
            galleryDrive.hidden = true;
            galleryDrive.style.display = "none";
        }
        galleryVideo.pause();
        galleryVideo.removeAttribute("src");
        galleryVideo.load();
        galleryVideo.hidden = true;
        galleryVideo.style.display = "none";
        galleryImage.hidden = false;
        galleryImage.style.display = "block";
        galleryImage.src = galleryImages[galleryIndex];
        galleryImage.alt = `Imagem ${galleryIndex + 1} de ${galleryImages.length} do projeto`;
    }

    galleryDots.innerHTML = items.map((_, i) =>
        `<button type="button" class="gallery-dot${i === galleryIndex ? " active" : ""}" data-gallery-index="${i}" aria-label="Ver ${isVideoGallery ? "vídeo" : "imagem"} ${i + 1}" aria-current="${i === galleryIndex ? "true" : "false"}"></button>`
    ).join("");

    galleryDots.querySelectorAll("[data-gallery-index]").forEach(dot => {
        dot.addEventListener("click", () => {
            galleryIndex = Number(dot.dataset.galleryIndex);
            renderProjectGallery();
            restartGallery();
        });
    });

    const hasMultipleItems = items.length > 1;
    gallery.querySelectorAll(".gallery-arrow").forEach(button => {
        button.hidden = !hasMultipleItems;
    });
    galleryDots.hidden = !hasMultipleItems;
}

function stopGallery() {
    if (galleryTimer) {
        clearInterval(galleryTimer);
        galleryTimer = null;
    }
}

function startGallery() {
    stopGallery();
    if (galleryVideos.length || galleryImages.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        return;

    galleryTimer = setInterval(() => {
        const total = galleryVideos.length || galleryImages.length;
    galleryIndex = (galleryIndex + 1) % total;
        renderProjectGallery();
    }, 4200);
}

function restartGallery() {
    startGallery();
}

function stopProjectVideo() {
    if (modalVideo) {
        modalVideo.innerHTML = "";
        modalVideo.hidden = true;
    }
}

function closeProjectModal() {
    modal.classList.remove("open", "video-project", "image-project");
    if (galleryVideoToggle) galleryVideoToggle.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    stopGallery();
    if (galleryDrive) {
        galleryDrive.src = "about:blank";
        galleryDrive.hidden = true;
        galleryDrive.style.display = "none";
    }
    if (galleryVideo) {
        galleryVideo.pause();
        galleryVideo.removeAttribute("src");
        galleryVideo.load();
        galleryVideo.hidden = true;
        galleryVideo.style.display = "none";
    }
    updateGalleryVideoToggle();
    galleryImage.hidden = false;
    galleryImage.style.display = "block";
    stopProjectVideo();
    lastProjectTrigger?.focus();
}

document.querySelector(".gallery-prev")?.addEventListener("click", () => {
    const total = galleryVideos.length || galleryImages.length;
    galleryIndex = (galleryIndex - 1 + total) % total;
    renderProjectGallery();
    restartGallery();
});

document.querySelector(".gallery-next")?.addEventListener("click", () => {
    const total = galleryVideos.length || galleryImages.length;
    if (!total) return;
    galleryIndex = (galleryIndex + 1) % total;
    renderProjectGallery();
    restartGallery();
});

document.querySelectorAll("[data-project]").forEach(card => {
    card.addEventListener("click", () => {
        lastProjectTrigger = card;
        const project = projects[card.dataset.project];
        if (!project)
            return;

        document.querySelector("#modalCategory").textContent = project.category;
        document.querySelector("#modalTitle").textContent = project.title;
        document.querySelector("#modalDescription").textContent = project.description;

        stopGallery();
        stopProjectVideo();
        galleryImages = project.images || [];
        galleryVideos = project.videos || [];
        galleryIndex = 0;
        modal.classList.toggle("video-project", galleryVideos.length > 0);
        // Os projetos de imagem recebem o layout visual limpo; o card
        // "GESTÃO DE REDES SOCIAIS" fica intencionalmente fora deste ajuste.
        modal.classList.toggle(
            "image-project",
            galleryImages.length > 0 && galleryVideos.length === 0 && card.dataset.project !== "social"
        );
        // O controlo play/pause existe exclusivamente para galerias de vídeo.
        if (galleryVideoToggle) galleryVideoToggle.hidden = galleryVideos.length === 0;
        gallery.hidden = galleryImages.length === 0 && galleryVideos.length === 0;

        // Limpa o estado visual anterior para não reutilizar uma imagem de outro projeto.
        galleryImage.hidden = true;
        galleryImage.style.display = "none";
        galleryVideo.pause();
        galleryVideo.hidden = true;
        galleryVideo.style.display = "none";

        if (galleryVideos.length || galleryImages.length) {
            renderProjectGallery();
            startGallery();
        }

        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        modal.querySelector(".modal-close")?.focus();
    });
});

modal?.querySelectorAll("[data-close]").forEach(element => {
    element.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal?.classList.contains("open"))
        closeProjectModal();

    if (modal?.classList.contains("open") && !gallery?.hidden && (galleryVideos.length > 1 || galleryImages.length > 1)) {
        if (event.key === "ArrowLeft")
            document.querySelector(".gallery-prev")?.click();
        if (event.key === "ArrowRight")
            document.querySelector(".gallery-next")?.click();
    }
});
// -----------------------------------------------------------------------------
// 4. FORMULÁRIO — retorno de sucesso/erro e gravação no Supabase
// -----------------------------------------------------------------------------
const siteNotice = document.getElementById("siteNotice");
let lastNoticeTrigger = null;
function closeSiteNotice() {
    siteNotice?.classList.remove("open");
    siteNotice?.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastNoticeTrigger?.focus?.();
}
function showSiteNotice(kind) {
    if (!siteNotice)
        return;
    const en = document.documentElement.lang === "en";
    const success = kind === "success";
    const copy = success ? (en ? {
        kicker: "MESSAGE SENT", title: "We’ve received your message!",
        text: "Thank you for contacting MARKETERIZZE. Our team will review your enquiry and get back to you as soon as possible.",
        privacyTitle: "Your privacy matters.",
        privacyText: "The personal data submitted through this form will be handled responsibly and confidentially, in accordance with applicable data protection laws, including the Brazilian General Data Protection Law (LGPD — Law No. 13,709/2018), and used to review and respond to your enquiry.", button: "Close", symbol: "✓"
    } : {
        kicker: "MENSAGEM ENVIADA", title: "Recebemos a sua mensagem!",
        text: "Obrigado por entrar em contacto com a MARKETERIZZE. A nossa equipa irá analisar o seu pedido e entraremos em contacto assim que possível.",
        privacyTitle: "A sua privacidade importa.",
        privacyText: "Os dados pessoais enviados através deste formulário serão tratados pela MARKETERIZZE de forma responsável e confidencial, em conformidade com a legislação aplicável de proteção de dados, incluindo a Lei Geral de Proteção de Dados (LGPD — Lei n.º 13.709/2018), e utilizados para analisar e responder ao seu contacto.", button: "Fechar", symbol: "✓"
    }) : (en ? {
        kicker: "PLEASE CHECK", title: "We couldn’t send your message", text: "Please check the required fields and your privacy consent, then try again. If the problem continues, contact us directly.", privacyTitle: "Your privacy matters.", privacyText: "Your information is handled responsibly and used to respond to your enquiry.", button: "Got it", symbol: "!"
    } : {
        kicker: "ATENÇÃO", title: "Não foi possível enviar a mensagem", text: "Verifique os campos obrigatórios e a confirmação de privacidade e tente novamente. Se o problema continuar, entre em contacto connosco diretamente.", privacyTitle: "A sua privacidade importa.", privacyText: "As suas informações são tratadas com responsabilidade e utilizadas para responder ao seu contacto.", button: "Entendi", symbol: "!"
    });
    document.getElementById("siteNoticeKicker").textContent = copy.kicker;
    document.getElementById("siteNoticeTitle").textContent = copy.title;
    document.getElementById("siteNoticeText").textContent = copy.text;
    document.getElementById("siteNoticePrivacyTitle").textContent = copy.privacyTitle;
    document.getElementById("siteNoticePrivacyText").textContent = copy.privacyText;
    document.getElementById("siteNoticeButton").textContent = copy.button;
    document.getElementById("siteNoticeSymbol").textContent = copy.symbol;
    lastNoticeTrigger = document.activeElement;
    siteNotice.classList.add("open");
    siteNotice.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    document.getElementById("siteNoticeButton")?.focus();
}
siteNotice?.querySelectorAll("[data-notice-close]").forEach(el => el.addEventListener("click", closeSiteNotice));
document.addEventListener("keydown", e => { if (e.key === "Escape" && siteNotice?.classList.contains("open"))
    closeSiteNotice(); });
document.querySelector("#contactForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const en = document.documentElement.lang === "en";
    const submitButton = form.querySelector('button[type="submit"]');
    const originalLabel = submitButton?.textContent;
    const consent = form.querySelector('[name="consentimento"]');
    if (!consent?.checked) {
        showSiteNotice("error");
        consent?.focus();
        return;
    }
    const lead = {
        nome: String(d.get("nome") || "").trim(),
        empresa: String(d.get("empresa") || "").trim(),
        email: String(d.get("email") || "").trim(),
        telefone: String(d.get("telefone") || "").trim()
            ? `${String(d.get("codigo_pais") || "+351").trim()} ${String(d.get("telefone") || "").trim()}`
            : null,
        servico: String(d.get("servico") || "").trim(),
        mensagem: String(d.get("mensagem") || "").trim() || null
    };
    if (!lead.nome || !lead.empresa || !lead.email || !lead.servico) {
        showSiteNotice("error");
        return;
    }
    if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = en ? "Sending..." : "Enviando...";
    }
    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/leads`, {
            method: "POST",
            headers: {
                apikey: SUPABASE_PUBLISHABLE_KEY,
                Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
                "Content-Type": "application/json",
                Prefer: "return=minimal"
            },
            body: JSON.stringify(lead)
        });
        if (!response.ok) {
            const detail = await response.text();
            throw new Error(`Supabase ${response.status}: ${detail}`);
        }
        form.reset();
        showSiteNotice("success");
    }
    catch (error) {
        console.error("Erro ao guardar contacto no Supabase:", error);
        showSiteNotice("error");
    }
    finally {
        if (submitButton) {
            submitButton.disabled = false;
            submitButton.textContent = originalLabel || (en ? "Send message" : "Enviar mensagem");
        }
    }
});
// -----------------------------------------------------------------------------
// 5. POLÍTICAS DE PRIVACIDADE E COOKIES
// -----------------------------------------------------------------------------
// Os links legais abrem conteúdo dentro do site; não levam a uma página vazia.
const legalModal = document.getElementById("legalModal");
const legalTitle = document.getElementById("legalTitle");
const legalContent = document.getElementById("legalContent");
let lastLegalTrigger = null;
const legalCopy = {
    privacy: {
        pt: {
            title: "Política de Privacidade",
            html: `<p>A MARKETERIZZE respeita a privacidade de quem visita o nosso site e entra em contacto connosco. Esta informação resume como tratamos os dados enviados através do formulário de contacto.</p>
        <h3>Que dados podemos receber?</h3><p>Nome, empresa ou marca, endereço de e-mail, telefone, serviço de interesse e informações que decida incluir na mensagem.</p>
        <h3>Para que utilizamos os dados?</h3><p>Utilizamos os dados para receber, analisar e responder ao seu pedido de contacto, dar seguimento à conversa e prestar informações sobre os serviços solicitados.</p>
        <h3>Como são tratados?</h3><p>Os dados são tratados de forma responsável e apenas por meios adequados à finalidade do contacto. Não devem ser enviados dados pessoais sensíveis através deste formulário.</p>
        <h3>Os seus direitos</h3><p>Pode solicitar acesso, retificação ou apagamento dos seus dados, bem como colocar questões sobre o respetivo tratamento, através de <a href="mailto:marketerizze@gmail.com">marketerizze@gmail.com</a>.</p>
        <h3>Enquadramento legal</h3><p>O tratamento será realizado de acordo com a legislação de proteção de dados aplicável, incluindo o RGPD (Regulamento (UE) 2016/679) e, quando aplicável, a LGPD brasileira (Lei n.º 13.709/2018).</p>
        <p><strong>Nota:</strong> este texto é uma informação resumida. A versão jurídica completa deverá identificar formalmente o responsável pelo tratamento, os prazos de conservação, os destinatários e os fundamentos legais aplicáveis a cada operação.</p>`
        },
        en: {
            title: "Privacy Policy",
            html: `<p>MARKETERIZZE respects the privacy of people who visit our website and contact us. This notice summarizes how we handle information submitted through the contact form.</p>
        <h3>What information may we receive?</h3><p>Name, company or brand, email address, telephone number, service of interest and any information you choose to include in your message.</p>
        <h3>Why do we use it?</h3><p>We use this information to receive, review and respond to your enquiry and provide information about the services requested.</p>
        <h3>How is it handled?</h3><p>Information is handled responsibly and only for purposes related to your enquiry. Please do not submit sensitive personal data through this form.</p>
        <h3>Your rights</h3><p>You may request access, correction or deletion of your information, or ask questions about its processing, by emailing <a href="mailto:marketerizze@gmail.com">marketerizze@gmail.com</a>.</p>
        <h3>Legal framework</h3><p>Processing is carried out in accordance with applicable data protection laws, including the GDPR (EU Regulation 2016/679) and, where applicable, Brazil’s LGPD (Law No. 13,709/2018).</p>
        <p><strong>Note:</strong> this is a summary notice. A complete legal policy should formally identify the data controller, retention periods, recipients and the legal basis for each processing activity.</p>`
        }
    },
    cookies: {
        pt: {
            title: "Política de Cookies",
            html: `<p>Este site utiliza cookies necessários ao seu funcionamento. Com a sua autorização, também poderá utilizar cookies analíticos para compreender a utilização do site e melhorar a experiência.</p>
        <h3>Cookies necessários</h3><p>São essenciais para funcionalidades básicas, segurança e registo das suas preferências de consentimento. Permanecem ativos.</p>
        <h3>Cookies analíticos</h3><p>Podem ajudar a medir visitas e compreender a navegação. Só são ativados depois de selecionar «Aceitar todos» ou autorizar esta categoria nas configurações.</p>
        <h3>Alterar a sua escolha</h3><p>Pode voltar a abrir as configurações através do aviso de cookies apresentado no site. A sua escolha fica guardada neste navegador.</p>`
        },
        en: {
            title: "Cookie Policy",
            html: `<p>This website uses cookies that are necessary for its operation. With your permission, analytics cookies may also be used to understand website usage and improve the experience.</p>
        <h3>Necessary cookies</h3><p>These support basic functionality, security and the storage of your consent preferences. They remain active.</p>
        <h3>Analytics cookies</h3><p>These may help measure visits and understand browsing behaviour. They are enabled only after you select “Accept all” or allow this category in settings.</p>
        <h3>Change your choice</h3><p>You can reopen cookie settings through the cookie notice displayed on the website. Your choice is stored in this browser.</p>`
        }
    }
};
function openLegalModal(kind, trigger) {
    if (!legalModal || !legalCopy[kind])
        return;
    lastLegalTrigger = trigger || document.activeElement;
    const lang = document.documentElement.lang === "en" ? "en" : "pt";
    const copy = legalCopy[kind][lang];
    legalTitle.textContent = copy.title;
    legalContent.innerHTML = copy.html;
    legalModal.classList.add("open");
    legalModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    legalModal.querySelector("[data-legal-close]")?.focus();
}
function closeLegalModal() {
    if (!legalModal)
        return;
    legalModal.classList.remove("open");
    legalModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    lastLegalTrigger?.focus?.();
}
document.addEventListener("click", event => {
    const link = event.target.closest("[data-legal]");
    if (!link)
        return;
    event.preventDefault();
    if (link.dataset.legal === "privacy")
        openLegalModal("privacy", link);
    if (link.dataset.legal === "cookies")
        openLegalModal("cookies", link);
});
legalModal?.querySelectorAll("[data-legal-close]").forEach(button => button.addEventListener("click", closeLegalModal));
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && legalModal?.classList.contains("open"))
        closeLegalModal();
});

