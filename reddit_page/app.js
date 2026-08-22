const data = {
    n8n: [
        {
            title: "Daily Discussion | August 22, 2026",
            url: "https://reddit.com/r/soccer/comments/1vv14as/daily_discussion_august_22_2026/",
            score: 23,
            comments: 344,
            engagement: 367
        },
        {
            title: "Whats the best way to learn n8n automations?",
            url: "https://reddit.com/r/AiAutomations/comments/1vv7uh9/whats_the_best_way_to_learn_n8n_automations/",
            score: 1,
            comments: 4,
            engagement: 5
        },
        {
            title: "I got tired of paying Apify per-request, so I built my own block-based browser automation platform (open-source, dockerized)",
            url: "https://reddit.com/r/webdev/comments/1vvapiw/i_got_tired_of_paying_apify_perrequest_so_i_built/",
            score: 0,
            comments: 4,
            engagement: 4
        },
        {
            title: "Looking for Real Client Project Experience",
            url: "https://reddit.com/r/n8n_ai_agents/comments/1vv2w0p/looking_for_real_client_project_experience/",
            score: 3,
            comments: 0,
            engagement: 3
        },
        {
            title: "ThreatsDay: Gogs 10.0 RCE, n8n Workflow-to-RCE, GLM-5.3 AI Exploit, and More",
            url: "https://reddit.com/r/deeplearning/comments/1vuuxs3/threatsday_gogs_100_rce_n8n_workflowtorce_glm53/",
            score: 1,
            comments: 2,
            engagement: 3
        }
    ],
    automacao: [
        {
            title: "Fiz uma plataforma de automação por conta própria e agora minha empresa quer usar, devo entregar o código?",
            url: "https://reddit.com/r/conselhodecarreira/comments/1vulz67/fiz_uma_plataforma_de_automa%C3%A7%C3%A3o_por_conta_pr%C3%B3pria/",
            score: 8,
            comments: 40,
            engagement: 48
        },
        {
            title: "Fiz um jogo sobre abrir 500.000 caixas, o que vocês gostariam de encontrar dentro delas?",
            url: "https://reddit.com/r/jogatina/comments/1vueaqx/fiz_um_jogo_sobre_abrir_500000_caixas_o_que_voc%C3%AAs/",
            score: 20,
            comments: 3,
            engagement: 23
        },
        {
            title: "Fiz um jogo incremental em primeira pessoa sobre abrir 500.000 caixas",
            url: "https://reddit.com/r/gamesEcultura/comments/1vukmki/fiz_um_jogo_incremental_em_primeira_pessoa_sobre/",
            score: 14,
            comments: 1,
            engagement: 15
        },
        {
            title: "Redução de consumo dos agentes",
            url: "https://reddit.com/r/brdev/comments/1vucaqg/redu%C3%A7%C3%A3o_de_consumo_dos_agentes/",
            score: 8,
            comments: 6,
            engagement: 14
        },
        {
            title: "Estarei a ser ridiculo por querer sair de uma empresa devido ao software utilizado na mesma?",
            url: "https://reddit.com/r/jovemedinamica/comments/1vvbdk9/estarei_a_ser_ridiculo_por_querer_sair_de_uma/",
            score: 3,
            comments: 4,
            engagement: 7
        }
    ]
};

// Icons SVG components
const icons = {
    upvote: `<svg class="stat-icon" viewBox="0 0 24 24"><path d="M4 14h4v7a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-7h4a1.001 1.001 0 0 0 .781-1.625l-8-10c-.381-.475-1.181-.475-1.562 0l-8 10A1.001 1.001 0 0 0 4 14z"/></svg>`,
    comment: `<svg class="stat-icon" viewBox="0 0 24 24"><path d="M20 2H4c-1.103 0-2 .897-2 2v18l5.333-4H20c1.103 0 2-.897 2-2V4c0-1.103-.897-2-2-2zm0 14H6.667L4 18V4h16v12z"/></svg>`,
    fire: `<svg class="stat-icon" viewBox="0 0 24 24"><path d="M11.602 13.7599L13.014 15.1719L21.4795 6.7063L22.8938 8.12051L13.014 18.0003L11.602 16.5883L11.6019 16.5884L10.1884 18.0019L10.187 18.0003L10.1855 18.0019L8.77196 16.5884L8.7718 16.5883L7.3598 18.0003L-0.000183105 10.6403L1.41403 9.2261L7.3598 15.1719L8.7718 13.7599L10.1855 15.1736L11.602 13.7599Z"/></svg>`, // Using a trendy icon here, or a flame for engagement
    externalLink: `<svg class="external-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`
};

document.addEventListener('DOMContentLoaded', () => {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const postsContainer = document.getElementById('posts-container');
    const tabIndicator = document.querySelector('.tab-indicator');

    // Function to render posts for a specific tab
    function renderPosts(tabKey) {
        postsContainer.innerHTML = '';
        const posts = data[tabKey];

        if (!posts || posts.length === 0) {
            postsContainer.innerHTML = '<p style="text-align: center; color: var(--text-tertiary);">Nenhum post encontrado.</p>';
            return;
        }

        posts.forEach((post, index) => {
            const delay = index * 0.1; // Stagger animation
            
            const card = document.createElement('a');
            card.href = post.url;
            card.target = "_blank";
            card.rel = "noopener noreferrer";
            card.className = 'post-card post-enter';
            card.style.animationDelay = `${delay}s`;
            
            // Format number (e.g. 1k+ if needed, but our data is raw)
            const fmt = (num) => new Intl.NumberFormat('pt-BR').format(num);

            card.innerHTML = `
                <div class="post-rank">#${index + 1}</div>
                <div class="post-content">
                    <h3 class="post-title">${post.title}</h3>
                    <div class="post-stats">
                        <div class="stat-item" title="Upvotes">
                            ${icons.upvote} ${fmt(post.score)}
                        </div>
                        <div class="stat-item" title="Comentários">
                            ${icons.comment} ${fmt(post.comments)}
                        </div>
                        <div class="stat-item total" title="Engajamento Total">
                            🔥 ${fmt(post.engagement)} Engajamento
                        </div>
                    </div>
                </div>
                ${icons.externalLink}
            `;
            
            postsContainer.appendChild(card);
        });
    }

    // Function to update active tab indicator pill position
    function updateIndicator(activeBtn) {
        const btnRect = activeBtn.getBoundingClientRect();
        const containerRect = activeBtn.parentElement.getBoundingClientRect();
        
        tabIndicator.style.width = `${btnRect.width}px`;
        tabIndicator.style.transform = `translateX(${btnRect.left - containerRect.left}px)`;
    }

    // Event listeners for tabs
    tabBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            const targetBtn = e.target;
            targetBtn.classList.add('active');
            
            // Move indicator
            updateIndicator(targetBtn);
            
            // Render specific posts
            const tabKey = targetBtn.getAttribute('data-tab');
            renderPosts(tabKey);
        });
    });

    // Initialize the first tab
    const initialActiveBtn = document.querySelector('.tab-btn.active');
    // We need a small timeout for fonts/layout to settle to properly measure the indicator width initially
    setTimeout(() => {
        updateIndicator(initialActiveBtn);
        renderPosts(initialActiveBtn.getAttribute('data-tab'));
    }, 50);

    // Update indicator on window resize to keep it aligned
    window.addEventListener('resize', () => {
        const activeBtn = document.querySelector('.tab-btn.active');
        if (activeBtn) updateIndicator(activeBtn);
    });

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';

    if (currentTheme === 'light') {
        document.body.classList.add('light-theme');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const theme = document.body.classList.contains('light-theme') ? 'light' : 'dark';
        localStorage.setItem('theme', theme);
        
        // Recalculate indicator position after layout settles
        setTimeout(() => {
            const activeBtn = document.querySelector('.tab-btn.active');
            if (activeBtn) updateIndicator(activeBtn);
        }, 150);
    });
});
