# MARKETERIZZE — Website

## Visão geral
Site institucional da MARKETERIZZE, desenvolvido em HTML5, CSS3 e JavaScript puro (Vanilla JS), sem framework de interface. O formulário de contacto utiliza a API REST do Supabase. O aviso de cookies gere o consentimento antes de carregar o Google Analytics.

## Estrutura de pastas

```text
site-marketerizze/
├── index.html                 # Documento principal e estrutura das páginas
├── css/
│   └── styles.css             # Identidade visual, componentes e responsividade
├── js/
│   ├── main.js                # Navegação, idiomas, portfólio, formulário e políticas
│   └── cookies.js             # Consentimento, preferências e carregamento GA4
├── assets/
│   └── images/
│       ├── brand/             # Logótipos, símbolo e favicons oficiais
│       ├── clients/           # Logótipos dos clientes
│       ├── icons/             # Ícones de etapas, serviços e verbos da marca
│       ├── portfolio/
│       │   └── borny47/       # Fotografias do álbum Borny47
│       ├── sections/          # Fotografias das áreas Estratégia, Comunicação e Imagem
│       └── ui/                # Outros recursos visuais da interface
└── docs/
    └── README.md              # Documentação do projeto
```

## Como executar localmente
1. Extrair o ZIP.
2. Abrir a pasta `site-marketerizze` no Visual Studio Code.
3. Executar `index.html` com a extensão Live Server (recomendado) ou servir a pasta com um servidor HTTP local.
4. Para testar o formulário, usar uma ligação à internet e confirmar a configuração do Supabase.

Não abrir diretamente por `file://` se quiser testar todos os recursos de navegação, formulários e políticas do navegador. Utilizar `http://localhost`.

## Tecnologias
- HTML5 semântico: estrutura, formulários, diálogos e navegação.
- CSS3: identidade visual, grelhas, animações, breakpoints e acessibilidade.
- JavaScript ES6+: navegação, tradução PT/EN, galerias, modais e formulários.
- Supabase REST API: gravação dos pedidos de contacto.
- Google Analytics 4: carregado apenas após consentimento analítico.
- Google Fonts: DM Sans e Playfair Display.

## Funcionalidades
- Navegação por páginas internas com hash e suporte aos botões voltar/avançar.
- Menu adaptado a telemóvel e tablet.
- Alternância de idioma PT/EN com preferência guardada no navegador.
- Galeria Borny47 com avanço automático e controlos manuais.
- Pop-ups de projetos e incorporação de vídeos enquanto os MP4 finais não forem entregues.
- Formulário de contacto com validação e consentimento obrigatório.
- Mensagens de sucesso/erro personalizadas.
- Aviso de cookies com aceitar, rejeitar e configurações.
- Políticas de privacidade e cookies em janelas internas.
- Layout responsivo para desktop, tablet e telemóvel.

## Pontos que dependem de materiais ou validação externa
- Os vídeos de Sukarra e Frann Gomes ainda usam o embed do Instagram. Substituir por MP4 quando os ficheiros forem disponibilizados.
- Não foram inventadas fotografias em falta de projetos do portfólio. Os cards usam apenas imagens e logótipos já existentes no pacote.
- A política de privacidade apresentada no site é um resumo informativo e precisa de validação jurídica antes de ser considerada uma política completa.
- Confirmar no Supabase as políticas RLS da tabela `public.leads` e restringir as permissões ao mínimo necessário.
- O site usa uma chave publicável do Supabase no frontend. Nunca colocar chaves secretas ou `service_role` no browser.

## Convenções de manutenção
- Guardar novas imagens em `assets/images/` na subpasta correspondente.
- Usar nomes de ficheiros curtos, minúsculos e sem espaços ou acentos.
- Preferir WebP/AVIF para novas fotografias otimizadas e SVG para ícones vetoriais.
- Adicionar `alt` descritivo às imagens informativas; usar `alt=""` em elementos puramente decorativos.
- Adicionar comentários antes de blocos de lógica complexa e manter os scripts separados por responsabilidade.
- Testar cada alteração em pelo menos 390px, 768px e 1366px de largura.
