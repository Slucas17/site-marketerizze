/* ============================================================================
   MARKETERIZZE — GESTÃO DE CONSENTIMENTO DE COOKIES
   - Cookies necessários: sempre ativos.
   - Cookies analíticos: só são carregados após consentimento afirmativo.
   - Preferências guardadas localmente neste navegador.
   ============================================================================ */
(function () {
    // ID de medição configurado para a propriedade GA4 do projeto.
    const measurementId = 'G-4P5SJRHFBQ';
    const consentKey = 'marketerizze_cookie_preferences_v1';
    const banner = document.getElementById('cookieConsent');
    const backdrop = document.getElementById('cookieBackdrop');
    const preferences = document.getElementById('cookiePreferences');
    const analyticsChoice = document.getElementById('analyticsChoice');
    const en = () => document.documentElement.lang === 'en';
    // Carrega o Google Analytics apenas depois de uma escolha afirmativa.
    function loadAnalytics() {
        if (window.marketerizzeAnalyticsLoaded)
            return;
        window.marketerizzeAnalyticsLoaded = true;
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        window.gtag = gtag;
        gtag('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
        gtag('js', new Date());
        gtag('consent', 'update', { analytics_storage: 'granted' });
        gtag('config', measurementId);
        const tag = document.createElement('script');
        tag.async = true;
        tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
        document.head.appendChild(tag);
    }
    // Atualiza os rótulos do aviso de acordo com o idioma ativo.
    function updateCopy() {
        const copy = en() ? {
            title: 'Your privacy matters to us', description: 'We use first- and third-party cookies to improve our services, understand how the site is used and, where applicable, personalize content. You can accept all cookies, reject non-essential cookies or adjust your preferences. ', policy: 'Cookie Policy', settings: 'Settings', reject: 'Reject all', accept: 'Accept all cookies', prefTitle: 'Cookie settings', prefDesc: 'Necessary cookies are always active. You can choose whether to allow analytics cookies.', necessary: 'Necessary cookies', necessaryDesc: 'Essential for the operation and security of the site.', analytics: 'Analytics cookies', analyticsDesc: 'Help us understand how the site is used.', save: 'Save preferences'
        } : {
            title: 'A sua privacidade é importante para nós', description: 'Utilizamos cookies próprios e de terceiros para melhorar os nossos serviços, compreender a utilização do site e, quando aplicável, personalizar conteúdos. Pode aceitar todos os cookies, rejeitar os não essenciais ou ajustar as suas preferências. ', policy: 'Política de Cookies', settings: 'Configurações', reject: 'Rejeitar todos', accept: 'Aceitar todos os cookies', prefTitle: 'Configurações de cookies', prefDesc: 'Os cookies necessários estão sempre ativos. Pode escolher se autoriza cookies analíticos.', necessary: 'Cookies necessários', necessaryDesc: 'Essenciais para o funcionamento e a segurança do site.', analytics: 'Cookies analíticos', analyticsDesc: 'Ajudam-nos a compreender como o site é utilizado.', save: 'Guardar preferências'
        };
        document.getElementById('cookieTitle').textContent = copy.title;
        const desc = document.getElementById('cookieDescription');
        desc.textContent = copy.description;
        const link = document.createElement('a');
        link.href = '#';
        link.dataset.legal = 'cookies';
        link.textContent = copy.policy;
        desc.appendChild(link);
        desc.append('.');
        document.getElementById('openCookieSettings').textContent = copy.settings;
        document.getElementById('rejectAnalytics').textContent = copy.reject;
        document.getElementById('acceptAnalytics').textContent = copy.accept;
        document.getElementById('cookiePreferencesTitle').textContent = copy.prefTitle;
        document.getElementById('cookiePreferencesDescription').textContent = copy.prefDesc;
        document.getElementById('necessaryTitle').textContent = copy.necessary;
        document.getElementById('necessaryDescription').textContent = copy.necessaryDesc;
        document.getElementById('analyticsTitle').textContent = copy.analytics;
        document.getElementById('analyticsDescription').textContent = copy.analyticsDesc;
        document.getElementById('saveCookiePreferences').textContent = copy.save;
    }
    function showBanner() { updateCopy(); banner.hidden = false; backdrop.hidden = false; }
    function closeBanner() { banner.hidden = true; backdrop.hidden = true; preferences.hidden = true; }
    // Regista a escolha do visitante e fecha o aviso.
    function saveChoice(analytics) {
        const choice = { necessary: true, analytics: !!analytics, updatedAt: new Date().toISOString() };
        saved = choice;
        localStorage.setItem(consentKey, JSON.stringify(choice));
        localStorage.setItem('marketerizze_analytics_consent', analytics ? 'accepted' : 'rejected');
        closeBanner();
        if (analytics)
            loadAnalytics();
    }
    let saved = null;
    try {
        saved = JSON.parse(localStorage.getItem(consentKey) || 'null');
        if (!saved) {
            const legacy = localStorage.getItem('marketerizze_analytics_consent');
            if (legacy === 'accepted' || legacy === 'rejected')
                saved = { necessary: true, analytics: legacy === 'accepted' };
        }
    }
    catch (e) { }
    if (saved && saved.necessary === true) {
        if (saved.analytics === true)
            loadAnalytics();
    }
    else
        showBanner();
    document.getElementById('acceptAnalytics').addEventListener('click', () => saveChoice(true));
    document.getElementById('rejectAnalytics').addEventListener('click', () => saveChoice(false));
    document.getElementById('openCookieSettings').addEventListener('click', () => {
        preferences.hidden = !preferences.hidden;
        analyticsChoice.checked = !!(saved && saved.analytics);
    });
    document.getElementById('saveCookiePreferences').addEventListener('click', () => saveChoice(analyticsChoice.checked));
    backdrop.addEventListener('click', () => { });
    document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => { if (!banner.hidden)
        updateCopy(); }));
})();

