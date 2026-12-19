// Integração pública do formulário com Supabase. Nunca coloque aqui uma chave sb_secret_ ou service_role.
const SUPABASE_URL = "https://btjcxljqhuqlhupdnevb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_vh-7iOZdnb7_25FG9GHiYQ_VeJixekE";
const toggle = document.querySelector(".toggle");
const nav = document.querySelector(".header nav");
const views = [...document.querySelectorAll("[data-page]")];
const viewLinks = [...document.querySelectorAll("[data-view]")];
const languageButtons = [...document.querySelectorAll("[data-lang]")];

function showView(name) {
  const target = views.find(v => v.dataset.page === name) || views[0];
  views.forEach(v => v.classList.toggle("active", v === target));
  viewLinks.forEach(link => {
    const active = link.dataset.view === target.dataset.page;
    if (link.closest("nav")) {
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  });
  nav?.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (location.hash !== `#${target.dataset.page}`) history.replaceState(null, "", `#${target.dataset.page}`);
}
viewLinks.forEach(link => link.addEventListener("click", e => {
  e.preventDefault();
  showView(link.dataset.view);
}));
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});

const translations = {
"pt-BR": {
nav:["Home","Sobre","Soluções","Portfólio","Contato"],cta:"Vamos conversar?",
title:"MARKETERIZZE | Sua equipe de marketing",
hero:"Sua equipe<br>de <em>marketing.</em>",lead:"Você cuida do seu negócio.<br><strong>Nós cuidamos da sua comunicação.</strong>",
desc:"Ajudamos empresas a pensar, organizar e desenvolver sua comunicação, reunindo estratégia, conteúdo, design, fotografia e vídeo em um só lugar.",
special:"ESPECIALISTAS EM GESTÃO DE REDES SOCIAIS.",talk:"Vamos conversar ↗",projects:"Conheça os nossos projetos",
problemTitle:"Seu negócio tem muito a oferecer. <em>Sua comunicação precisa mostrar isso.</em>",
problem1:"Administrar uma empresa já exige tempo, atenção e muitas decisões. Pensar no marketing, criar conteúdos, organizar as redes sociais e planejar campanhas não precisa ser mais uma preocupação.",
problem2:"A MARKETERIZZE entra para assumir essa frente.",problem3:"Conhecemos o negócio, identificamos o que vale a pena comunicar e transformamos ideias e oportunidades em ações. Tudo com planejamento, criatividade e atenção ao que faz sentido para cada empresa.",
izzeTitle:"Está na hora de<br><em>marketerizar</em> o seu negócio.", izzeNote:"A MARKETERIZZE reúne o pensamento estratégico e a execução criativa para colocar tudo em movimento.",
areasTitle:"Um time completo<br><em>para a sua marca.</em>",areasDesc:"Uma comunicação consistente não acontece de forma isolada. Estratégia, comunicação e imagem precisam trabalhar juntas para apresentar o negócio com clareza, identidade e intenção.",
processTitle:"Da ideia<br><em>à execução.</em>",processDesc:"Cada projeto começa com uma conversa e um entendimento real do negócio. A partir daí, organizamos o trabalho e colocamos as ideias em movimento.",
aboutTitle:"Uma equipe com olhar estratégico e <em>espírito criativo.</em>",
clientsTitle:"Negócios que fazem parte<br><em>da nossa trajetória.</em>",clientsDesc:"Empresas e projetos que confiaram na MARKETERIZZE para pensar, criar e desenvolver sua comunicação.",
ctaTitle:"Você tem um negócio.<br>Nós temos ideias para<br><em>colocar em movimento.</em>",
ctaDesc:"Está na hora de organizar sua comunicação, desenvolver novas ideias ou contar com uma equipe para cuidar do marketing?",
ctaExtra:"Vamos conversar sobre seu negócio e entender como podemos trabalhar juntos.",brandline:"MARKETERIZZE seu negócio também.",
aboutPageTitle:"Somos a sua <em>equipe de marketing.</em>",
aboutText:[
"Consolidada em Portugal em 2025, após uma trajetória iniciada em 2021, no Brasil, a agência foi fundada por Tayane Prim, publicitária e fotógrafa, a partir da união entre criatividade, estratégia, comunicação e produção visual.",
"Mais do que oferecer serviços isolados, a MARKETERIZZE trabalha de forma integrada, acompanhando cada projeto desde a compreensão das necessidades do negócio até ao planejamento, à criação e à execução das ações de marketing.",
"O nosso propósito é proporcionar às empresas o suporte de uma equipe de marketing completa, reunindo diferentes competências e soluções, sem que precisem necessariamente de manter uma estrutura interna para gerir sua comunicação.",
"Acreditamos que uma comunicação eficaz não acontece por acaso. É construída com estratégia, criatividade, consistência e, acima de tudo, conhecimento sobre aquilo que torna cada negócio único."
],
solutionsTitle:"Tudo o que seu negócio precisa <em>para se comunicar melhor.</em>",
solutionsDesc:"Não trabalhamos com soluções isoladas sem olhar para o contexto. Entendemos o negócio, identificamos suas necessidades e reunimos as competências certas para desenvolver cada projeto.",
solutionDescriptions:[
["Pensar antes de comunicar.","Pensamos, planejamos e direcionamos ações de marketing alinhadas aos objetivos de cada negócio."],
["Dar voz, personalidade e consistência às marcas.","Criamos mensagens, conteúdos e experiências que aproximam marcas e pessoas."],
["Transformar ideias e mensagens em experiências visuais.","Construímos a expressão visual das marcas através de elementos gráficos, fotografia e produção audiovisual."]
],
solutionLists:[
["Planejamento estratégico de marketing","Diagnóstico de comunicação","Posicionamento de marca","Estratégia de conteúdo e planejamento editorial","Estruturação de campanhas","Estratégias de presença digital","Planejamento de ações comerciais"],
["Gestão de redes sociais","Criação de conteúdos","Copywriting","Materiais institucionais","Comunicação promocional","Campanhas publicitárias","Gestão de Meta Ads","Websites e Landing Pages"],
["Identidade visual","Direção de arte e universos visuais","Design gráfico","Fotografia profissional","Captação e edição de vídeo profissional","Captação mobile — conteúdos ágeis para redes sociais","Cobertura social media de eventos","Criação de banco de imagens proprietário"]
],
contactTitle:"MARKETERIZZE<br>seu negócio <em>também.</em>",
contactDesc:"Conte-nos sobre a sua empresa, os seus objetivos e os desafios que pretende superar. Vamos encontrar a melhor forma de marketerizar o seu negócio.",
formLabels:["Nome *","Empresa / Marca *","E-mail *","Telefone (opcional)","Serviço de interesse *","Conte-nos sobre o projeto"],
formOptions:["Selecione","Estratégia de marketing","Gestão de redes sociais","Criação de conteúdo","Identidade visual e design","Fotografia e vídeo","Campanhas e Meta Ads","Website ou Landing Page","Outro projeto"],
submit:"Enviar mensagem ↗",footer:"Somos a sua equipe de Marketing.<br>Estratégia · Comunicação · Imagem"
},
en: {
nav:["Home","About","Services","Portfolio","Contact"],cta:"Let's talk?",
title:"MARKETERIZZE | Your marketing team",
hero:"Your marketing<br><em>team.</em>",lead:"You take care of your business.<br><strong>We take care of your communication.</strong>",
desc:"We help businesses plan, organize and develop their communication, bringing strategy, content, design, photography and video together in one place.",
special:"SPECIALISTS IN SOCIAL MEDIA MANAGEMENT.",talk:"Let's talk ↗",projects:"Explore our projects",
problemTitle:"Your business has a lot to offer. <em>Your communication should show it.</em>",
problem1:"Running a business already takes time, focus and countless decisions. Marketing, content creation, social media and campaign planning shouldn't become another burden.",
problem2:"MARKETERIZZE is here to take care of that.",problem3:"We get to know your business, identify what is worth communicating and turn ideas and opportunities into action — with planning, creativity and attention to what makes sense for each company.",
izzeTitle:"It's time to<br><em>marketize</em> your business.",izzeNote:"MARKETERIZZE brings strategic thinking and creative execution together to get things moving.",
areasTitle:"A complete team<br><em>for your brand.</em>",areasDesc:"Consistent communication doesn't happen in isolation. Strategy, communication and visuals need to work together to present your business with clarity, identity and purpose.",
processTitle:"From idea<br><em>to execution.</em>",processDesc:"Every project starts with a conversation and a real understanding of your business. From there, we organize the work and bring ideas to life.",
aboutTitle:"A team with strategic vision and a <em>creative spirit.</em>",
clientsTitle:"Businesses that are part<br><em>of our journey.</em>",clientsDesc:"Companies and projects that trusted MARKETERIZZE to plan, create and develop their communication.",
ctaTitle:"You have a business.<br>We have ideas to<br><em>get things moving.</em>",
ctaDesc:"Ready to organize your communication, develop new ideas or have a team taking care of your marketing?",
ctaExtra:"Let's talk about your business and find out how we can work together.",brandline:"MARKETERIZZE your business too.",
aboutPageTitle:"Your <em>marketing team.</em>",
aboutText:[
"Established in Portugal in 2025, following a journey that began in Brazil in 2021, the agency was founded by Tayane Prim, an advertising professional and photographer, bringing together creativity, strategy, communication and visual production.",
"More than offering standalone services, MARKETERIZZE works in an integrated way, accompanying each project from understanding business needs to planning, creation and execution of marketing actions.",
"Our purpose is to provide businesses with the support of a complete marketing team, bringing together different skills and solutions without requiring them to maintain an in-house structure to manage their communication.",
"We believe effective communication doesn't happen by chance. It is built with strategy, creativity, consistency and, above all, an understanding of what makes each business unique."
],
solutionsTitle:"Everything your business needs <em>to communicate better.</em>",
solutionsDesc:"We don't offer isolated solutions without looking at the bigger picture. We understand your business, identify its needs and bring together the right skills for each project.",
solutionDescriptions:[
["Think before communicating.","We plan and guide marketing actions aligned with each business's goals."],
["Give brands a voice, personality and consistency.","We create messages, content and experiences that bring brands and people closer."],
["Turn ideas and messages into visual experiences.","We build brand expression through graphic elements, photography and audiovisual production."]
],
solutionLists:[
["Strategic marketing planning","Communication audit","Brand positioning","Content strategy and editorial planning","Campaign development","Digital presence strategies","Commercial action planning"],
["Social media management","Content creation","Copywriting","Corporate materials","Promotional communication","Advertising campaigns","Meta Ads management","Websites and landing pages"],
["Visual identity","Art direction and visual worlds","Graphic design","Professional photography","Professional video production and editing","Mobile content capture","Social media event coverage","Owned image bank creation"]
],
contactTitle:"MARKETERIZZE<br>your business <em>too.</em>",
contactDesc:"Tell us about your company, your goals and the challenges you want to overcome. Let's find the best way to marketize your business.",
formLabels:["Name *","Company / Brand *","Email *","Phone (optional)","Service of interest *","Tell us about your project"],
formOptions:["Select","Marketing strategy","Social media management","Content creation","Visual identity and design","Photography and video","Campaigns and Meta Ads","Website or landing page","Other project"],
submit:"Send message ↗",footer:"Your marketing team.<br>Strategy · Communication · Visuals"
}
};

function setLanguage(lang) {
 const t=translations[lang]||translations["pt-BR"];
 document.documentElement.lang=lang;
 document.title=t.title;
 const set=(selector,value)=>{const el=document.querySelector(selector);if(el&&value!==undefined)el.innerHTML=value;};
 [...nav.querySelectorAll("a")].forEach((a,i)=>a.textContent=t.nav[i]);
 document.querySelector(".navbtn").textContent=t.cta;
 set(".hero h1",t.hero);set(".hero .lead",t.lead);set(".hero .desc",t.desc);set(".specialist",t.special);
 set(".hero .actions a:first-child",t.talk);set(".hero .actions a:last-child",t.projects);
 set(".home-problem .two h2",t.problemTitle);
 const pp=document.querySelectorAll(".home-problem .two div p");[t.problem1,t.problem2,t.problem3].forEach((v,i)=>set(`.home-problem .two div p:nth-child(${i+1})`,v));
 set(".home-izze h2",t.izzeTitle);set(".home-izze .muted",t.izzeNote);
 set(".home-areas .heading h2",t.areasTitle);set(".home-areas .heading p",t.areasDesc);
 set(".home-process .two h2",t.processTitle);set(".home-process .two>p",t.processDesc);
 set(".home-about .two h2",t.aboutTitle);
 set(".clients h2",t.clientsTitle);set(".clients>p",t.clientsDesc);
 set(".contact-cta h2",t.ctaTitle);set(".contact-cta p:first-of-type",t.ctaDesc);set(".contact-cta p:nth-of-type(2)",t.ctaExtra);set(".contact-cta strong",t.brandline);
 set(".page-intro .two h2",t.aboutPageTitle);
 t.aboutText.forEach((v,i)=>set(`.page-intro .two div p:nth-of-type(${i+1})`,v));
 set(".solutions-page .heading h2",t.solutionsTitle);set(".solutions-page .heading p",t.solutionsDesc);
 t.solutionDescriptions.forEach((d,i)=>{const card=document.querySelector(`.detailed-cards article:nth-child(${i+1})`);if(card){card.querySelector("h4").textContent=d[0];card.querySelector("p").textContent=d[1];card.querySelector("ul").innerHTML=t.solutionLists[i].map(x=>`<li>${x}</li>`).join("");}});
 set(".page-contact h2",t.contactTitle);set(".page-contact .two>div p",t.contactDesc);
 document.querySelectorAll("#contactForm label").forEach((label,i)=>{const text=[...label.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());if(text)text.textContent=t.formLabels[i]+" ";});
 const select=document.querySelector('[name="servico"]');if(select)select.innerHTML=t.formOptions.map((x,i)=>`<option value="${i===0?"":x}">${x}</option>`).join("");
 const submit=document.querySelector("#contactForm button");if(submit)submit.textContent=t.submit;
 set("footer .footer-main p",t.footer);
 languageButtons.forEach(b=>{const active=b.dataset.lang===lang;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
 try{localStorage.setItem("marketerizze-language",lang);}catch(e){}
}
languageButtons.forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
const initial=location.hash.replace("#","");
showView(views.some(v=>v.dataset.page===initial)?initial:"home");
let saved="pt-BR";try{saved=localStorage.getItem("marketerizze-language")||saved;}catch(e){}setLanguage(saved);

// Portfólio: pop-up com informação e ligação para os materiais disponíveis.
const projects={
borny:{category:"IDENTIDADE VISUAL",title:"Borny47 — desenvolvimento de logotipo",description:"Projeto de desenvolvimento de identidade visual e logotipo para a academia Borny47. A galeria de imagens pode ser adicionada a este pop-up.",url:"https://drive.google.com/drive/folders/1M94IGlGT15Zpxvw4IdIto3fsn5x9NE4N"},
universo:{category:"DESIGN GRÁFICO",title:"Universo Piercing e Supplies",description:"Projeto de design gráfico e comunicação visual para a Universo Piercing e Supplies.",url:"https://www.instagram.com/marketerizze/"},
sukarra:{category:"GESTÃO DE REDES SOCIAIS",title:"Sukarra Grill — captação de conteúdo visual",description:"Dia de captação de conteúdo visual para comunicação e redes sociais do Sukarra Grill.",url:"https://www.instagram.com/p/DXbOz7RssIh/"},
mobile:{category:"CAPTAÇÃO MOBILE",title:"Sukarra Grill — conteúdo mobile",description:"Conteúdos ágeis captados em formato mobile para as redes sociais do restaurante.",url:"https://www.instagram.com/marketerizze/"},
frann:{category:"CAPTAÇÃO E EDIÇÃO DE VÍDEO",title:"Curso online — Frann Gomes",description:"Produção e edição de vídeo para comunicação de curso online.",url:"https://www.instagram.com/p/DfDmfqjtJSB/"},
website:{category:"WEBSITE",title:"Tayane Prim Fotografia",description:"Projeto de website. A MARKETERIZZE apresenta este trabalho como projeto de portfólio, sem destacar outra marca como parceira da agência.",url:"https://www.instagram.com/marketerizze/"}
};
const modal=document.querySelector("#projectModal");
document.querySelectorAll("[data-project]").forEach(card=>card.addEventListener("click",()=>{
 const p=projects[card.dataset.project];if(!p)return;
 document.querySelector("#modalCategory").textContent=p.category;
 document.querySelector("#modalTitle").textContent=p.title;
 document.querySelector("#modalDescription").textContent=p.description;
 const link=document.querySelector("#modalLink");link.href=p.url;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}));
modal?.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",()=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal?.classList.contains("open")){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}});

document.querySelector("#contactForm")?.addEventListener("submit", async e => {
  e.preventDefault();
  const form = e.currentTarget;
  const d = new FormData(form);
  const en = document.documentElement.lang === "en";
  const submitButton = form.querySelector('button[type="submit"]');
  const originalLabel = submitButton?.textContent;
  const lead = {
    nome: String(d.get("nome") || "").trim(),
    empresa: String(d.get("empresa") || "").trim(),
    email: String(d.get("email") || "").trim(),
    telefone: String(d.get("telefone") || "").trim() || null,
    servico: String(d.get("servico") || "").trim(),
    mensagem: String(d.get("mensagem") || "").trim() || null
  };
  if (!lead.nome || !lead.empresa || !lead.email || !lead.servico) {
    alert(en ? "Please fill in all required fields." : "Preencha todos os campos obrigatórios.");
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
    alert(en ? "Thank you! Your message has been received. We will be in touch soon." : "Obrigada! Sua mensagem foi recebida. Em breve entraremos em contato.");
  } catch (error) {
    console.error("Erro ao guardar contacto no Supabase:", error);
    alert(en ? "We couldn't send your message right now. Please try again or contact us via WhatsApp." : "Não foi possível enviar sua mensagem agora. Tente novamente ou entre em contato pelo WhatsApp.");
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel || (en ? "Send message ↗" : "Enviar mensagem ↗");
    }
  }
});
