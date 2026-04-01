/* 
    SIYAH SYSTEM v13.0 | JAVASCRIPT ENGINE
    Features: Badge Generator, Language Clickability, Github Repositories Sorting.
*/

// Title Typewriter FX
const titleText = "Siyah | Creative Systems Developer";
let titleIdx = 0;
let isTitleDeleting = false;
function animateTitle() {
    document.title = titleText.substring(0, titleIdx) + (titleIdx % 2 === 0 ? "_" : "");
    if (!isTitleDeleting) {
        if (titleIdx < titleText.length) { titleIdx++; setTimeout(animateTitle, 150); }
        else { isTitleDeleting = true; setTimeout(animateTitle, 2500); }
    } else {
        if (titleIdx > 5) { titleIdx--; setTimeout(animateTitle, 80); } 
        else { isTitleDeleting = false; setTimeout(animateTitle, 500); }
    }
}
animateTitle();

const projectMetadata = {
    "hypesquad-remover": {
        en: "[Systems Core] Advanced Discord interaction utility targeting token optimization and API badge management protocols.",
        tr: "[Sistem Çekirdeği] Token optimizasyonu ve API rozet yönetim protokollerini hedefleyen gelişmiş Discord etkileşim aracı.",
        ru: "[Ядро системы] Продвинутая утилита Discord для оптимизации токенов.",
        fr: "[Cœur de système] Utilitaire Discord avancé pour l'optimisation des jetons."
    },
    "starhub.lol": {
        en: "[Hub Architecture] Full-scale community dashboard utilizing secure OAuth2 flow and high-performance serverless backend.",
        tr: "[Hub Mimarisi] Güvenli OAuth2 akışı ve yüksek performanslı serverless arkayüzü ile tam kapsamlı topluluk paneli.",
        ru: "[Архитектура Хаба] Полномасштабная панель сообщества с OAuth2.",
        fr: "[Architecture du Hub] Tableau de bord communautaire complet avec OAuth2."
    },
    "J2ST-NEW": {
        en: "[Modular Logic] High-performance codebase architecture focusing on rapid deployment and modular execution scripts.",
        tr: "[Modüler Mantık] Hızlı dağıtım ve modüler yürütme betiklerine odaklanan yüksek performanslı kod mimarisi.",
        ru: "[Модульная логика] Высокопроизводительная архитектура кода.",
        fr: "[Logique modulaire] Architecture de codebase haute performance."
    }
};

const translations = {
    en: {
        tab_about: "Siyah", tab_works: "My Projects", tab_contact: "Contact",
        hero_prefix: "WHO IS", hero_name: "SIYAH?",
        about_description_main: "Hello, I am Siyah. I am a developer dedicated to crafting premium digital solutions. Focusing on <strong>minimalism and performance</strong>.",
        about_description_details: "My code journey started with Discord utility tools and evolved into full-scale web platforms. I love transforming complex algorithms into <strong>smooth and minimalist</strong> digital experiences.",
        projects_title: "MY PROJECTS", view_repo: "Open Source", btn_download: "DL",
        connect_title: "CONTACT HUB.", connect_description: "Initiate a new interactive session within the digital ecosystem.",
        link_wa: "WHATSAPP", link_ig: "INSTAGRAM", link_dc: "DISCORD", link_gh: "GITHUB"
    },
    tr: {
        tab_about: "Siyah", tab_works: "Projelerim", tab_contact: "İletişim",
        hero_prefix: "SIYAH", hero_name: "KIMDIR?",
        about_description_main: "Merhaba, ben Siyah. İleri düzey web çözümleri ve Discord mimarileri geliştiren bir geliştiriciyim. <strong>Minimalizm ve performans</strong> odağındayım.",
        about_description_details: "Discord araçlarıyla başlayan kod yolculuğum, bugün tam kapsamlı web platformlarına dönüştü. Karmaşık algoritmaları pürüzsüz deneyimlere dönüştürmek en büyük heyecanım.",
        projects_title: "PROJELERİM", view_repo: "Kaynağı Aç", btn_download: "İndir",
        connect_title: "İLETİŞİM MERKEZİ.", connect_description: "Dijital ekosistemde yeni bir etkileşimli oturum başlatın.",
        link_wa: "WHATSAPP", link_ig: "INSTAGRAM", link_dc: "DISCORD", link_gh: "GITHUB"
    },
    ru: {
        tab_about: "Сия", tab_works: "Мои Проекты", tab_contact: "Контакт",
        hero_prefix: "КТО ТАКОЙ", hero_name: "СИЯ?",
        about_description_main: "Здравствуйте, я Сия. Я разработчик, создающий премиальные цифровые решения. Сосредоточен на <strong>минимализме и производительности</strong>.",
        about_description_details: "Мой путь начался с инструментов для Discord. Обожаю превращать сложные алгоритмы в <strong>плавный и стильный</strong> цифровой опыт.",
        projects_title: "МОИ ПРОЕКТЫ", view_repo: "Источник", btn_download: "Скач",
        connect_title: "ХАБ КОНТАКТОВ.", connect_description: "Начните новую интерактивную сессию в цифровой экосистеме.",
        link_wa: "ВАТСАП", link_ig: "ИНСТАГРАМ", link_dc: "ДИСКОРД", link_gh: "ГИТХАБ"
    },
    fr: {
        tab_about: "Siyah", tab_works: "Mes Projets", tab_contact: "Contact",
        hero_prefix: "QUI EST", hero_name: "SIYAH ?",
        about_description_main: "Bonjour, je suis Siyah. Je suis un développeur dédié à la création de solutions numériques premium.",
        about_description_details: "Mon parcours a commencé avec des outils Discord. J'aime transformer des algorithmes complexes en expériences numériques <strong>fluides et minimalistes</strong>.",
        projects_title: "MES PROJETS", view_repo: "Source ouverte", btn_download: "Télé",
        connect_title: "HUB DE CONTACT.", connect_description: "Lancez une nouvelle session interactive dans l'écosystème numérique.",
        link_wa: "WHATSAPP", link_ig: "INSTAGRAM", link_dc: "DISCORD", link_gh: "GITHUB"
    }
};

let currentLang = localStorage.getItem('lang') || 'tr';
let currentTheme = localStorage.getItem('theme') || 'dark';
const activeLoops = new Map();

async function typeEffect(el, text, speed = 40, loopId) {
    el.innerHTML = '';
    const temp = document.createElement('div'); temp.innerHTML = text;
    const nodes = Array.from(temp.childNodes);
    for (const node of nodes) {
        if (activeLoops.get(el) !== loopId) return false;
        if (node.nodeType === 3) {
            for (let char of node.textContent) {
                if (activeLoops.get(el) !== loopId) return false;
                el.innerHTML += char; await new Promise(r => setTimeout(r, speed));
            }
        } else {
            const tag = node.cloneNode(false); el.appendChild(tag);
            for (let char of node.textContent) {
                if (activeLoops.get(el) !== loopId) return false;
                tag.innerHTML += char; await new Promise(r => setTimeout(r, speed));
            }
        }
    }
    return true;
}

async function eraseEffect(el, speed = 20, loopId) {
    let content = el.innerHTML;
    while (content.length > 0) {
        if (activeLoops.get(el) !== loopId) return false;
        content = content.substring(0, content.length - 1);
        el.innerHTML = content; await new Promise(r => setTimeout(r, speed));
    }
    return true;
}

async function startDescriptionSequence(sectionId, keys) {
    const loopId = Date.now() + Math.random();
    const section = document.getElementById(sectionId); if (!section) return;
    const targets = keys.map(k => section.querySelector(`[data-i18n="${k}"]`)).filter(t => t);
    targets.forEach(t => activeLoops.set(t, loopId));

    while (true) {
        if (activeLoops.get(targets[0]) !== loopId) break;
        targets.forEach(t => t.innerHTML = '');
        for (const t of targets) {
            const key = t.getAttribute('data-i18n');
            const txt = translations[currentLang][key] || "";
            if (!await typeEffect(t, txt, 30, loopId)) return;
        }
        for (let i = 0; i < 120; i++) { if (activeLoops.get(targets[0]) !== loopId) break; await new Promise(r => setTimeout(r, 100)); }
        for (let i = targets.length - 1; i >= 0; i--) {
            if (!await eraseEffect(targets[i], 12, loopId)) return;
        }
        await new Promise(r => setTimeout(r, 800));
    }
}

function applyLocalization(lang) {
    currentLang = lang; localStorage.setItem('lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const isDynamic = ["about_description_main", "about_description_details", "connect_description"].includes(key);
        if (!isDynamic && translations[lang][key]) {
            activeLoops.set(el, null); el.innerHTML = translations[lang][key];
            if (el.classList.contains('prefix')) el.setAttribute('data-text', translations[lang][key]);
        }
    });

    const flags = { tr: "tr", en: "us", ru: "ru", fr: "fr" };
    const names = { tr: "TR", en: "EN", ru: "RU", fr: "FR" };
    document.getElementById('current-flag').src = `https://flagcdn.com/w40/${flags[lang]}.png`;
    document.getElementById('current-lang-name').innerText = names[lang];

    startDescriptionSequence('view-about', ["about_description_main", "about_description_details"]);
    startDescriptionSequence('view-contact', ["connect_description"]);
    fetchGitHubRepos();
}

function getLanguageColor(lang) {
    const colors = {
        "JavaScript": "#f1e05a", "HTML": "#e34c26", "CSS": "#563d7c", "Python": "#3572A5",
        "TypeScript": "#3178c6", "Java": "#b07219", "C#": "#178600", "PHP": "#4F5D95",
        "EJS": "#a91e50", "Vue": "#41b883", "C++": "#f34b7d", "Ruby": "#701516", "Go": "#00ADD8"
    };
    return colors[lang] || "#ffffff";
}

window.toggleLike = function(e, repoName, baseStars) {
    e.preventDefault();
    let liked = localStorage.getItem('star_' + repoName) === 'true';
    liked = !liked;
    localStorage.setItem('star_' + repoName, liked);
    
    const btn = e.currentTarget;
    const svg = btn.querySelector('svg');
    const span = btn.querySelector('span');
    
    if (liked) {
        btn.classList.add('liked');
        svg.setAttribute('fill', 'currentColor');
        span.innerText = baseStars + 1;
    } else {
        btn.classList.remove('liked');
        svg.setAttribute('fill', 'none');
        span.innerText = baseStars;
    }
}

async function fetchGitHubRepos() {
    const container = document.getElementById('projects-container'); if (!container) return;
    try {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 5rem; font-family: 'Mono', monospace; color: var(--text-muted); opacity:0.4;">SCANNING_ALL_NODES...<br>ANALYZING_METADATA_AND_DEDUPLICATING...</div>`;
        
        let allRepos = [];
        let page = 1;
        
        while (page <= 3) {
            const resp = await fetch(`https://api.github.com/users/siyahxr/repos?sort=updated&per_page=100&page=${page}`);
            if (!resp.ok) throw "API_ERROR";
            const repos = await resp.json();
            if (repos.length === 0) break;
            allRepos = allRepos.concat(repos);
            if (repos.length < 100) break;
            page++;
        }

        const validRepos = allRepos.filter(r => !r.fork);
        const uniqueRepos = validRepos;

        container.innerHTML = '';
        uniqueRepos.forEach(repo => {
            const desc = (projectMetadata[repo.name] && projectMetadata[repo.name][currentLang]) 
                ? projectMetadata[repo.name][currentLang] 
                : (repo.description || "System protocol compiled.");
            
            const lang = repo.language || 'Code';
            const langColor = getLanguageColor(repo.language || 'Unknown');
            
            const sizeKB = repo.size;
            const sizeStr = sizeKB > 1024 ? (sizeKB / 1024).toFixed(1) + ' MB' : sizeKB + ' KB';
            const stars = repo.stargazers_count;
            const isLiked = localStorage.getItem('star_' + repo.name) === 'true';
            const displayStars = stars + (isLiked ? 1 : 0);
            
            // New Badge Engine
            // The onclick events stop the card's <a> tag from triggering if the user clicks the explicit badge.
            container.innerHTML += `
                <a href="${repo.html_url}" class="project-card hoverable" target="_blank">
                    <div>
                        <h3 style="display:flex; justify-content:space-between; align-items:flex-start;">
                            ${repo.name} 
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.3;"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                        </h3>
                        <p>${desc}</p>
                    </div>
                    <div class="repo-analysis">
                        <button class="badge badge-lang" style="--lang-color: ${langColor};" onclick="event.preventDefault(); window.open('https://github.com/siyahxr/${repo.name}/search?l=${lang}', '_blank')">
                            <div class="repo-lang-dot"></div> ${lang}
                        </button>
                        <button class="badge badge-star ${isLiked ? 'liked' : ''}" onclick="toggleLike(event, '${repo.name}', ${stars})">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            <span>${displayStars}</span>
                        </button>
                        <button class="badge badge-size" onclick="event.preventDefault(); window.location.href='https://github.com/siyahxr/${repo.name}/archive/refs/heads/${repo.default_branch}.zip'">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                            ${sizeStr} (${translations[currentLang].btn_download})
                        </button>
                    </div>
                </a>`;
        });
    } catch (e) {
        console.error("Hub Scan Failed:", e);
        const fallback = ["hypesquad-remover", "starhub.lol", "J2ST-NEW"];
        container.innerHTML = fallback.map(k => `<a href="https://github.com/siyahxr/${k}" class="project-card hoverable" target="_blank"><h3 style="display:flex; justify-content:space-between; align-items:flex-start;">${k} <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.3;"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg></h3><p>${projectMetadata[k]?.[currentLang] || ''}</p></a>`).join('');
    }
}

function initInterface() {
    const glow = document.getElementById('cursor-glow'); const dot = document.getElementById('cursor-dot');
    let mx = 0, my = 0, dx = 0, dy = 0;
    window.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; glow.style.left = `${mx}px`; glow.style.top = `${my}px`; });
    function drawCursor() { dx += (mx - dx) * 0.3; dy += (my - dy) * 0.3; dot.style.left = `${dx}px`; dot.style.top = `${dy}px`; requestAnimationFrame(drawCursor); }
    drawCursor();

    const themeBtn = document.getElementById('theme-btn');
    const updateIcon = () => { themeBtn.innerHTML = currentTheme === 'dark' ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>` : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`; };
    themeBtn.addEventListener('click', () => { currentTheme = currentTheme === 'dark' ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', currentTheme); localStorage.setItem('theme', currentTheme); updateIcon(); });
    updateIcon(); document.documentElement.setAttribute('data-theme', currentTheme);

    document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(x => x.classList.remove('active')); t.classList.add('active');
        document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
        document.getElementById(`view-${t.getAttribute('data-view')}`).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }));

    document.querySelectorAll('.lang-item').forEach(i => i.addEventListener('click', () => applyLocalization(i.getAttribute('data-lang'))));
}

document.addEventListener('DOMContentLoaded', () => { initInterface(); applyLocalization(currentLang); });
