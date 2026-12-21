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
nav:["Início","Sobre","Soluções","Portfólio","Contato"],cta:"Vamos conversar?",
title:"MARKETERIZZE | Sua equipe de marketing",
hero:"Sua equipe<br>de <em>marketing.</em>",lead:"Você cuida do seu negócio.<br><strong>Nós cuidamos da sua comunicação.</strong>",
desc:"Ajudamos empresas a pensar, organizar e desenvolver sua comunicação, reunindo estratégia, conteúdo, design, fotografia e vídeo em um só lugar.",
special:"ESPECIALISTAS EM GESTÃO DE REDES SOCIAIS.",talk:"Vamos conversar",projects:"Conheça os nossos projetos",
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
["Transformar ideias e mensagens em experiências visuais.","Construímos a expressão visual das marcas através de elementos gráficos, fotografia e produção audiovisual."],
["Acompanhar, analisar e otimizar.","Acompanhamos a evolução das ações para entender o que funciona, identificar oportunidades e orientar os próximos passos."]
],
solutionLists:[
["Planejamento estratégico de marketing","Diagnóstico de comunicação","Posicionamento de marca","Estratégia de conteúdo e planejamento editorial","Estruturação de campanhas","Estratégias de presença digital","Planejamento de ações comerciais"],
["Gestão de redes sociais","Criação de conteúdos","Copywriting","Materiais institucionais","Comunicação promocional","Campanhas publicitárias","Gestão de Meta Ads","Websites e Landing Pages"],
["Identidade visual","Direção de arte e universos visuais","Design gráfico","Fotografia profissional","Captação e edição de vídeo profissional","Captação mobile — conteúdos ágeis para redes sociais","Cobertura social media de eventos","Criação de banco de imagens proprietário"],
["Análise de desempenho","Acompanhamento de indicadores","Relatórios e leitura de resultados","Otimização contínua","Recomendações estratégicas"]
],
contactTitle:"MARKETERIZZE<br>seu negócio <em>também.</em>",
contactDesc:"Conte-nos sobre a sua empresa, os seus objetivos e os desafios que pretende superar. Vamos encontrar a melhor forma de marketerizar o seu negócio.",
formLabels:["Nome *","Empresa / Marca *","E-mail *","Telefone (opcional)","Serviço de interesse *","Conte-nos sobre o projeto"],
formOptions:["Selecione","Estratégia de marketing","Gestão de redes sociais","Criação de conteúdo","Identidade visual e design","Fotografia e vídeo","Campanhas e Meta Ads","Website ou Landing Page","Outro projeto"],
submit:"Enviar mensagem",consent:"Li e concordo com a <a href=\"#\" data-legal=\"privacy\">Política de Privacidade</a> e autorizo o tratamento dos meus dados para que a MARKETERIZZE possa responder a este contacto. *",footer:"Somos a sua equipe de Marketing.<br>Estratégia · Comunicação · Imagem"
},
en: {
nav:["Início","About","Services","Portfolio","Contact"],cta:"Let's talk?",
title:"MARKETERIZZE | Your marketing team",
hero:"Your marketing<br><em>team.</em>",lead:"You take care of your business.<br><strong>We take care of your communication.</strong>",
desc:"We help businesses plan, organize and develop their communication, bringing strategy, content, design, photography and video together in one place.",
special:"SPECIALISTS IN SOCIAL MEDIA MANAGEMENT.",talk:"Let's talk",projects:"Explore our projects",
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
["Turn ideas and messages into visual experiences.","We build brand expression through graphic elements, photography and audiovisual production."],
["Monitor, analyse and optimise.","We track the progress of actions to understand what works, identify opportunities and guide the next steps."]
],
solutionLists:[
["Strategic marketing planning","Communication audit","Brand positioning","Content strategy and editorial planning","Campaign development","Digital presence strategies","Commercial action planning"],
["Social media management","Content creation","Copywriting","Corporate materials","Promotional communication","Advertising campaigns","Meta Ads management","Websites and landing pages"],
["Visual identity","Art direction and visual worlds","Graphic design","Professional photography","Professional video production and editing","Mobile content capture","Social media event coverage","Owned image bank creation"],
["Performance analysis","KPI monitoring","Reporting and results review","Continuous optimisation","Strategic recommendations"]
],
contactTitle:"MARKETERIZZE<br>your business <em>too.</em>",
contactDesc:"Tell us about your company, your goals and the challenges you want to overcome. Let's find the best way to marketize your business.",
formLabels:["Name *","Company / Brand *","Email *","Phone (optional)","Service of interest *","Tell us about your project"],
formOptions:["Select","Marketing strategy","Social media management","Content creation","Visual identity and design","Photography and video","Campaigns and Meta Ads","Website or landing page","Other project"],
submit:"Send message",consent:"I have read and agree to the <a href=\"#\" data-legal=\"privacy\">Privacy Policy</a> and consent to the processing of my data so MARKETERIZZE can respond to this enquiry. *",footer:"Your marketing team.<br>Strategy · Communication · Visuals"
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
 const pp=document.querySelectorAll(".home-problem .two div p");[t.problem1,t.problem2,t.problem3].forEach((v,i)=>{if(pp[i])pp[i].innerHTML=i===1?`<strong>${v}</strong>`:v;});
 set(".home-izze h2",t.izzeTitle);set(".home-izze .muted",t.izzeNote);
  const actionCards = lang==="en" ? [
    ["ORGAN","ize","your strategy","and communication"],
    ["UPDAT","e","your content","and channels"],
    ["PROFESSIONAL","ize","your business","image"],
    ["POTENTIAL","ize","your ideas and","opportunities"]
  ] : [
    ["ORGAN","ize","sua estratégia","e comunicação"],
    ["ATUAL","ize","seus conteúdos","e canais"],
    ["PROFISSIONAL","ize","a imagem do","seu negócio"],
    ["POTENCIAL","ize","suas ideias e","oportunidades"]
  ];
  document.querySelectorAll(".home-izze .izze-list article").forEach((card,i)=>{
    const a=actionCards[i]; if(!a)return;
    card.querySelector("h3").innerHTML=`${a[0]}<span>${a[1]}</span>`;
    card.querySelector("p").innerHTML=`${a[2]}<br>${a[3]}`;
  });
 set(".home-areas .heading h2",t.areasTitle);set(".home-areas .heading p",t.areasDesc);["Estratégia","Comunicação","Imagem"].forEach((v,i)=>{const el=document.querySelector(`.pillar-grid .pillar:nth-child(${i+1}) h3`);if(el)el.textContent=(lang==="en"?["Strategy","Communication","Visuals"][i]:v);});
 set(".home-process .two h2",t.processTitle);set(".home-process .two>p",t.processDesc);
 set(".home-about .two h2",t.aboutTitle);
 set(".clients h2",t.clientsTitle);set(".clients>p",t.clientsDesc);
 set(".contact-cta h2",t.ctaTitle);set(".contact-cta p:first-of-type",t.ctaDesc);set(".contact-cta p:nth-of-type(2)",t.ctaExtra);set(".contact-cta strong",t.brandline);
 set(".page-intro .two h2",t.aboutPageTitle);
 t.aboutText.forEach((v,i)=>set(`.page-intro .two div p:nth-of-type(${i+1})`,v));
 set(".solutions-page .heading h2",t.solutionsTitle);set(".solutions-page .heading p",t.solutionsDesc);
 t.solutionDescriptions.forEach((d,i)=>{const card=document.querySelector(`.detailed-cards article:nth-child(${i+1})`);if(card){card.querySelector("h4").textContent=d[0];card.querySelector("p").textContent=d[1];card.querySelector("ul").innerHTML=t.solutionLists[i].map(x=>`<li>${x}</li>`).join("");}});
 set(".page-contact h2",t.contactTitle);set(".page-contact .two>div p",t.contactDesc);
 document.querySelectorAll("#contactForm > label").forEach((label,i)=>{const text=[...label.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim());if(text)text.textContent=t.formLabels[i]+" ";});
 const select=document.querySelector('[name="servico"]');if(select)select.innerHTML=t.formOptions.map((x,i)=>`<option value="${i===0?"":x}">${x}</option>`).join("");
 const submit=document.querySelector("#contactForm button");if(submit)submit.textContent=t.submit;
 const consentCopy=document.querySelector("[data-consent-copy]");if(consentCopy)consentCopy.innerHTML=t.consent;
 set("footer .footer-main p",t.footer);
 languageButtons.forEach(b=>{const active=b.dataset.lang===lang;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
 try{localStorage.setItem("marketerizze-language",lang);}catch(e){}
}
languageButtons.forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
const initial=location.hash.replace("#","");
showView(views.some(v=>v.dataset.page===initial)?initial:"Início");
let saved="pt-BR";try{saved=localStorage.getItem("marketerizze-language")||saved;}catch(e){}setLanguage(saved);

// Portfólio: pop-up com álbum de imagens para o projeto Borny47.
const projects={
borny:{category:"IDENTIDADE VISUAL",title:"Borny47 — desenvolvimento de logotipo",description:"Desenvolvimento da identidade visual da academia Borny47, explorando o logótipo e as suas aplicações em diferentes suportes."},
universo:{category:"DESIGN GRÁFICO",title:"Universo Piercing e Supplies",description:"Projeto de design gráfico e comunicação visual para a Universo Piercing e Supplies."},
sukarra:{category:"GESTÃO DE REDES SOCIAIS",title:"Sukarra Grill — captação de conteúdo visual",description:"Dia de captação de conteúdo visual para comunicação e redes sociais do Sukarra Grill.",video:"https://www.instagram.com/p/DXbOz7RssIh/embed/"},
mobile:{category:"CAPTAÇÃO MOBILE",title:"Sukarra Grill — conteúdo mobile",description:"Conteúdos ágeis captados em formato mobile para as redes sociais do restaurante."},
frann:{category:"CAPTAÇÃO E EDIÇÃO DE VÍDEO",title:"Curso online — Frann Gomes",description:"Produção e edição de vídeo para comunicação de curso online.",video:"https://www.instagram.com/p/DfDmfqjtJSB/embed/"},
website:{category:"WEBSITE",title:"Tayane Prim Fotografia",description:"Projeto de website. A MARKETERIZZE apresenta este trabalho como projeto de portfólio, sem destacar outra marca como parceira da agência."}
};
const modal=document.querySelector("#projectModal");
const gallery=document.querySelector("#modalGallery");
const galleryImage=document.querySelector("#modalGalleryImage");
const galleryDots=document.querySelector("#galleryDots");
const modalVideo=document.querySelector("#modalVideo");
const bornyImages=Array.from({length:7},(_,i)=>`assets/borny47/${i+1}.png`);
let galleryIndex=0, galleryTimer=null;
function renderBornyGallery(){
 if(!galleryImage)return;
 galleryImage.src=bornyImages[galleryIndex];
 galleryImage.alt=`Projeto Borny47 — imagem ${galleryIndex+1} de ${bornyImages.length}`;
 galleryDots.innerHTML=bornyImages.map((_,i)=>`<button type="button" class="gallery-dot${i===galleryIndex?" active":""}" data-gallery-index="${i}" aria-label="Ver fotografia ${i+1}" aria-current="${i===galleryIndex?"true":"false"}"></button>`).join("");
 galleryDots.querySelectorAll("[data-gallery-index]").forEach(dot=>dot.addEventListener("click",()=>{galleryIndex=Number(dot.dataset.galleryIndex);renderBornyGallery();restartGallery();}));
}
function stopGallery(){if(galleryTimer){clearInterval(galleryTimer);galleryTimer=null;}}
function startGallery(){stopGallery();galleryTimer=setInterval(()=>{galleryIndex=(galleryIndex+1)%bornyImages.length;renderBornyGallery();},4800);}
function restartGallery(){startGallery();}
function stopProjectVideo(){if(modalVideo){modalVideo.innerHTML="";modalVideo.hidden=true;}}
function closeProjectModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");stopGallery();stopProjectVideo();}
document.querySelector(".gallery-prev")?.addEventListener("click",()=>{galleryIndex=(galleryIndex-1+bornyImages.length)%bornyImages.length;renderBornyGallery();restartGallery();});
document.querySelector(".gallery-next")?.addEventListener("click",()=>{galleryIndex=(galleryIndex+1)%bornyImages.length;renderBornyGallery();restartGallery();});
document.querySelectorAll("[data-project]").forEach(card=>card.addEventListener("click",()=>{
 const p=projects[card.dataset.project];if(!p)return;
 document.querySelector("#modalCategory").textContent=p.category;
 document.querySelector("#modalTitle").textContent=p.title;
 document.querySelector("#modalDescription").textContent=p.description;
 const showGallery=card.dataset.project==="borny";
 const showVideo=Boolean(p.video);
 gallery.hidden=!showGallery;
 stopProjectVideo();
 if(showGallery){galleryIndex=0;renderBornyGallery();startGallery();}
 else stopGallery();
 if(showVideo){
  modalVideo.hidden=false;
  const frame=document.createElement("iframe");
  frame.src=p.video;
  frame.title=`Vídeo do projeto ${p.title}`;
  frame.loading="lazy";
  frame.allow="autoplay; encrypted-media; picture-in-picture; web-share";
  frame.allowFullscreen=true;
  frame.referrerPolicy="strict-origin-when-cross-origin";
  modalVideo.appendChild(frame);
 }
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");
}));
modal?.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeProjectModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&modal?.classList.contains("open"))closeProjectModal();});

const siteNotice = document.getElementById("siteNotice");
function closeSiteNotice() {
  siteNotice?.classList.remove("open");
  siteNotice?.setAttribute("aria-hidden", "true");
}
function showSiteNotice(kind) {
  if (!siteNotice) return;
  const en = document.documentElement.lang === "en";
  const success = kind === "success";
  const copy = success ? (en ? {
    kicker:"MESSAGE SENT", title:"We’ve received your message!",
    text:"Thank you for contacting MARKETERIZZE. Our team will review your enquiry and get back to you as soon as possible.",
    privacyTitle:"Your privacy matters.",
    privacyText:"The personal data submitted through this form will be handled responsibly and confidentially, in accordance with applicable data protection laws, including the Brazilian General Data Protection Law (LGPD — Law No. 13,709/2018), and used to review and respond to your enquiry.", button:"Close", symbol:"✓"
  } : {
    kicker:"MENSAGEM ENVIADA", title:"Recebemos a sua mensagem!",
    text:"Obrigado por entrar em contacto com a MARKETERIZZE. A nossa equipa irá analisar o seu pedido e entraremos em contacto assim que possível.",
    privacyTitle:"A sua privacidade importa.",
    privacyText:"Os dados pessoais enviados através deste formulário serão tratados pela MARKETERIZZE de forma responsável e confidencial, em conformidade com a legislação aplicável de proteção de dados, incluindo a Lei Geral de Proteção de Dados (LGPD — Lei n.º 13.709/2018), e utilizados para analisar e responder ao seu contacto.", button:"Fechar", symbol:"✓"
  }) : (en ? {
    kicker:"PLEASE CHECK", title:"We couldn’t send your message", text:"Please check the required fields and your privacy consent, then try again. If the problem continues, contact us directly.", privacyTitle:"Your privacy matters.", privacyText:"Your information is handled responsibly and used to respond to your enquiry.", button:"Got it", symbol:"!"
  } : {
    kicker:"ATENÇÃO", title:"Não foi possível enviar a mensagem", text:"Verifique os campos obrigatórios e a confirmação de privacidade e tente novamente. Se o problema continuar, entre em contacto connosco diretamente.", privacyTitle:"A sua privacidade importa.", privacyText:"As suas informações são tratadas com responsabilidade e utilizadas para responder ao seu contacto.", button:"Entendi", symbol:"!"
  });
  document.getElementById("siteNoticeKicker").textContent = copy.kicker;
  document.getElementById("siteNoticeTitle").textContent = copy.title;
  document.getElementById("siteNoticeText").textContent = copy.text;
  document.getElementById("siteNoticePrivacyTitle").textContent = copy.privacyTitle;
  document.getElementById("siteNoticePrivacyText").textContent = copy.privacyText;
  document.getElementById("siteNoticeButton").textContent = copy.button;
  document.getElementById("siteNoticeSymbol").textContent = copy.symbol;
  siteNotice.classList.add("open");
  siteNotice.setAttribute("aria-hidden", "false");
  document.getElementById("siteNoticeButton")?.focus();
}
siteNotice?.querySelectorAll("[data-notice-close]").forEach(el => el.addEventListener("click", closeSiteNotice));
document.addEventListener("keydown", e => { if (e.key === "Escape" && siteNotice?.classList.contains("open")) closeSiteNotice(); });

document.querySelector("#contactForm")?.addEventListener("submit", async e => {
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
    telefone: String(d.get("telefone") || "").trim() || null,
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
  } catch (error) {
    console.error("Erro ao guardar contacto no Supabase:", error);
    showSiteNotice("error");
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel || (en ? "Send message" : "Enviar mensagem");
    }
  }
});
