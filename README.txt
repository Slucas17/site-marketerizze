MARKETERIZZE — Website para VS Code

COMO USAR
1. Extraia o ZIP.
2. Abra a pasta no Visual Studio Code.
3. Abra index.html no navegador ou use a extensão Live Server.

FICHEIROS
- index.html: conteúdo e estrutura da landing page.
- styles.css: layout, cores, fontes e versão responsiva.
- script.js: menu mobile e formulário de contacto.
- assets/: imagem de fundo da home.

IMAGEM DE FUNDO
Coloque a imagem escolhida na pasta assets com o nome hero-home.jpg.
Recomendação: imagem horizontal 1920x1080 ou superior. Sem a imagem o site continua a funcionar com fundo em gradiente.

ANTES DE PUBLICAR
- Em script.js, substitua SEU_EMAIL@EXEMPLO.COM pelo e-mail real da agência.
- Substitua os quatro blocos visuais do portfólio por fotografias reais.
- Acrescente os links oficiais das redes sociais quando estiverem definidos.

DIREÇÃO VISUAL
Cores: preto, branco/papel e laranja #FF8507.
Fontes: DM Sans e Playfair Display (carregadas do Google Fonts).
O layout é uma landing page responsiva com navegação Home, Sobre, Soluções, Portfólio e Vamos conversar.

IDIOMAS
O seletor PT / EN fica no cabeçalho. PT corresponde ao português do Brasil (pt-BR) e EN ao inglês. A preferência de idioma fica salva no navegador.


ESTRUTURA ATUALIZADA CONFORME MARKETERIZZE_SITE.DOCX
- Navegação por páginas/áreas: Home, Sobre, Soluções, Portfólio e Contato.
- Home organizada em oito secções conforme o documento.
- Página Sobre com o texto institucional.
- Soluções divididas nos pilares Estratégia, Comunicação e Imagem, com lista completa de serviços.
- Portfólio com seis projetos e pop-up informativo.
- Formulário com Nome, Empresa/Marca, E-mail e Serviço obrigatórios; Telefone opcional.
- Links de Instagram, Facebook, LinkedIn, WhatsApp e e-mail no rodapé.
- Seletor PT (português do Brasil) / EN.
- Favicon oficial mantido em assets/favicon.png e assets/favicon.ico.

ANTES DE PUBLICAR
1. Em script.js, substitua SEU_EMAIL@EXEMPLO.COM pelo endereço que receberá os formulários.
2. As imagens dos projetos ainda são capas gráficas de demonstração. Substitua-as por fotografias reais na pasta assets.
3. O projeto Borny47 já abre o link da pasta de referência. Os restantes projetos abrem os links informados ou o Instagram da agência.
4. Os links de Política de Privacidade e Política de Cookies são marcadores e precisam receber as páginas/textos finais.
5. O formulário usa mailto: e abre o aplicativo de e-mail do visitante; para envio direto sem depender do aplicativo, será necessário integrar um serviço de formulários.


INTEGRAÇÃO SUPABASE — FORMULÁRIO DE CONTATO
O formulário envia os dados para a tabela public.leads do projeto Supabase.
A URL e a chave publishable estão configuradas no início de script.js.
A chave publishable é destinada ao frontend; nunca coloque a chave sb_secret_ ou service_role no site.
Campos enviados: nome, empresa, email, telefone, servico e mensagem.
A data (created_at) e o estado são preenchidos automaticamente pela tabela.

TESTE APÓS PUBLICAR
1. Faça um envio de teste no formulário do site.
2. No Supabase, abra Database > Tables > leads.
3. Confirme se o registo aparece.

NOTA
Esta atualização liga o formulário à base de dados. O painel privado e as estatísticas de visitas ainda serão construídos numa etapa separada.


CORREÇÃO VISUAL DO FORMULÁRIO
Foi corrigida a cor do texto digitado nos campos do formulário para garantir contraste com o fundo branco. Texto preto, placeholder cinza e foco laranja.


ATUALIZAÇÃO DE IDENTIDADE VISUAL — DEZEMBRO 2026
- Logótipo oficial aplicado no cabeçalho e rodapé em laranja #FF8507, a partir dos ficheiros de marca fornecidos.
- Símbolo da marca aplicado como favicon.
- Botão principal do cabeçalho e CTA da Home ajustados para laranja #FF8507.
- Removidos os caracteres decorativos de seta dos textos e botões.
- Ícones vetoriais SVG incluídos para Estratégia, Comunicação (smartphone), Imagem e Resultados.
- As quatro áreas aparecem na Home e na página Soluções.
- Página Soluções passa a incluir o eixo Resultados: análise de desempenho, indicadores, relatórios, otimização e recomendações.
- Etapas do processo atualizadas para Diagnóstico, Planeamento, Desenvolvimento, Execução e acompanhamento.

NOTA SOBRE A IMAGEM HERO
O ZIP recebido não continha o ficheiro fotográfico hero-home.jpg. A estrutura continua preparada para o receber em assets/hero-home.jpg. A imagem de fundo criada anteriormente deve ser adicionada a essa pasta com esse nome para aparecer na Home.
