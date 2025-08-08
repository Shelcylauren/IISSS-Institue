// Application principale
class HealthInstituteBlog {
    constructor() {
        this.currentRoute = '';
        this.blogPosts = this.generateBlogPosts();
        this.routes = {
            'home': this.renderHome,
            'about': this.renderAbout,
            'about/history': this.renderHistory,
            'about/mission': this.renderMission,
            'about/leadership': this.renderLeadership,
            'about/accreditation': this.renderAccreditation,
            'programs': this.renderPrograms,
            'programs/nursing': this.renderNursing,
            'programs/medicine': this.renderMedicine,
            'programs/pharmacy': this.renderPharmacy,
            'programs/physiotherapy': this.renderPhysiotherapy,
            'programs/public-health': this.renderPublicHealth,
            'programs/laboratory': this.renderLaboratory,
            'admissions': this.renderAdmissions,
            'admissions/undergraduate': this.renderUndergraduate,
            'admissions/graduate': this.renderGraduate,
            'admissions/doctoral': this.renderDoctoral,
            'admissions/international': this.renderInternational,
            'admissions/scholarships': this.renderScholarships,
            'faculty': this.renderFaculty,
            'research': this.renderResearch,
            'student-life': this.renderStudentLife,
            'announcements': this.renderAnnouncements,
            'contact': this.renderContact,
            'student-portal': this.renderStudentPortal,
            'library': this.renderLibrary,
            'calendar': this.renderCalendar,
            'careers': this.renderCareers,
            'health-center': this.renderHealthCenter
        };
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupMobileMenu();
        this.handleRoute();
        this.renderSidebar();
        this.setupScrollEffects();
    }

    setupEventListeners() {
        // Navigation clicks
        document.addEventListener('click', (e) => {
            if (e.target.hasAttribute('data-route')) {
                e.preventDefault();
                const route = e.target.getAttribute('data-route');
                this.navigate(route);
            }
        });

        // Browser navigation
        window.addEventListener('popstate', () => {
            this.handleRoute();
        });

        window.addEventListener('hashchange', () => {
            this.handleRoute();
        });

        // Form submissions
        document.addEventListener('submit', (e) => {
            if (e.target.classList.contains('contact-form')) {
                e.preventDefault();
                this.handleContactForm(e.target);
            }
        });
    }

    setupMobileMenu() {
        const navToggle = document.getElementById('nav-toggle');
        const navMenu = document.getElementById('nav-menu');

        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Fermer le menu mobile lors du clic sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Fermer le menu mobile lors du clic à l'extérieur
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }

    setupScrollEffects() {
        // Animation au scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up');
                }
            });
        }, observerOptions);

        // Observer les éléments après le rendu
        setTimeout(() => {
            document.querySelectorAll('.card, .blog-post, .stat-item').forEach(el => {
                observer.observe(el);
            });
        }, 100);
    }

    navigate(route) {
        window.location.hash = route;
        this.handleRoute();
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        this.currentRoute = hash;
        
        this.updateActiveNavLink(hash);
        
        if (this.routes[hash]) {
            this.routes[hash].call(this);
        } else {
            this.render404();
        }
        
        window.scrollTo(0, 0);
        this.setupScrollEffects();
    }

    updateActiveNavLink(route) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        
        const activeLink = document.querySelector(`[data-route="${route}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    renderContent(content) {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = `
            <div class="content-area">
                ${content}
            </div>
        `;
        
        // Réattacher la sidebar
        const sidebar = document.getElementById('sidebar');
        if (sidebar) {
            mainContent.appendChild(sidebar);
        }
    }

    renderSidebar() {
        const recentPosts = document.getElementById('recent-posts');
        if (recentPosts) {
            const recentPostsHtml = this.blogPosts.slice(0, 5).map(post => `
                <div class="post-item">
                    <div class="post-title">${post.title}</div>
                    <div class="post-date">${post.date}</div>
                </div>
            `).join('');
            
            recentPosts.innerHTML = recentPostsHtml;
        }
    }

    generateBlogPosts() {
        return [
            {
                id: 1,
                title: "Nouvelle formation en Télémédecine",
                excerpt: "L'ISSS lance un nouveau programme de formation en télémédecine pour répondre aux besoins croissants du secteur de la santé numérique.",
                content: "Contenu complet de l'article...",
                category: "formation",
                date: "15 Mars 2024",
                author: "Dr. Marie Dubois",
                image: "telemedicine.jpg"
            },
            {
                id: 2,
                title: "Recherche sur l'Intelligence Artificielle en Santé",
                excerpt: "Nos chercheurs développent des algorithmes d'IA pour améliorer le diagnostic médical et l'efficacité des traitements.",
                content: "Contenu complet de l'article...",
                category: "recherche",
                date: "12 Mars 2024",
                author: "Prof. Jean Martin",
                image: "ai-health.jpg"
            },
            {
                id: 3,
                title: "Journée Portes Ouvertes 2024",
                excerpt: "Venez découvrir nos formations et rencontrer nos étudiants et professeurs lors de notre journée portes ouvertes annuelle.",
                content: "Contenu complet de l'article...",
                category: "evenements",
                date: "10 Mars 2024",
                author: "Service Communication",
                image: "open-day.jpg"
            },
            {
                id: 4,
                title: "Partenariat avec l'Hôpital Universitaire",
                excerpt: "Signature d'un nouveau partenariat pour renforcer la formation pratique de nos étudiants en milieu hospitalier.",
                content: "Contenu complet de l'article...",
                category: "actualites",
                date: "8 Mars 2024",
                author: "Direction",
                image: "partnership.jpg"
            },
            {
                id: 5,
                title: "Concours d'Innovation en Santé",
                excerpt: "Nos étudiants remportent le premier prix du concours national d'innovation en santé avec leur projet de dispositif médical connecté.",
                content: "Contenu complet de l'article...",
                category: "vie-etudiante",
                date: "5 Mars 2024",
                author: "Bureau des Étudiants",
                image: "innovation.jpg"
            }
        ];
    }

    // Renderers pour chaque page
    renderHome() {
        const content = `
            <section class="hero">
                <div class="hero-content">
                    <h1>Institut Supérieur de Sciences de la Santé</h1>
                    <p>Former les professionnels de santé de demain avec excellence, innovation et humanité</p>
                    <div class="hero-buttons">
                        <a href="#programs" class="btn btn-primary" data-route="programs">
                            <i class="fas fa-graduation-cap"></i> Nos Formations
                        </a>
                        <a href="#admissions" class="btn btn-outline" data-route="admissions">
                            <i class="fas fa-user-plus"></i> Candidater
                        </a>
                    </div>
                </div>
            </section>

            <section class="stats">
                <div class="container">
                    <div class="grid grid-4">
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-users"></i>
                            </div>
                            <div class="stat-number">3,500+</div>
                            <div class="stat-label">Étudiants Actifs</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-graduation-cap"></i>
                            </div>
                            <div class="stat-number">12,000+</div>
                            <div class="stat-label">Diplômés</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-award"></i>
                            </div>
                            <div class="stat-number">96%</div>
                            <div class="stat-label">Taux d'Insertion</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-microscope"></i>
                            </div>
                            <div class="stat-number">15+</div>
                            <div class="stat-label">Laboratoires de Recherche</div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Nos Formations d'Excellence</h2>
                        <p class="section-subtitle">Des programmes innovants adaptés aux défis de la santé moderne</p>
                    </div>
                    
                    <div class="grid grid-3">
                        <div class="card">
                            <div class="card-icon" style="background: #e74c3c;">
                                <i class="fas fa-heartbeat"></i>
                            </div>
                            <h3 class="card-title">Sciences Infirmières</h3>
                            <p class="card-description">Formation complète pour devenir infirmier(ère) avec spécialisations en soins critiques, pédiatrie et gériatrie.</p>
                            <ul class="card-features">
                                <li>Licence en Sciences Infirmières</li>
                                <li>Master en Soins Spécialisés</li>
                                <li>Stages en milieu hospitalier</li>
                                <li>Simulation haute fidélité</li>
                            </ul>
                            <a href="#programs/nursing" class="btn btn-primary" data-route="programs/nursing">En savoir plus</a>
                        </div>
                        
                        <div class="card">
                            <div class="card-icon" style="background: #3498db;">
                                <i class="fas fa-stethoscope"></i>
                            </div>
                            <h3 class="card-title">Médecine</h3>
                            <p class="card-description">Cursus médical complet avec approche moderne intégrant nouvelles technologies et médecine personnalisée.</p>
                            <ul class="card-features">
                                <li>Doctorat en Médecine</li>
                                <li>Spécialisations multiples</li>
                                <li>Recherche clinique</li>
                                <li>Partenariats hospitaliers</li>
                            </ul>
                            <a href="#programs/medicine" class="btn btn-primary" data-route="programs/medicine">En savoir plus</a>
                        </div>
                        
                        <div class="card">
                            <div class="card-icon" style="background: #27ae60;">
                                <i class="fas fa-pills"></i>
                            </div>
                            <h3 class="card-title">Pharmacie</h3>
                            <p class="card-description">Formation pharmaceutique complète couvrant la recherche, le développement et la dispensation des médicaments.</p>
                            <ul class="card-features">
                                <li>Doctorat en Pharmacie</li>
                                <li>Pharmacie clinique</li>
                                <li>Recherche pharmaceutique</li>
                                <li>Industrie pharmaceutique</li>
                            </ul>
                            <a href="#programs/pharmacy" class="btn btn-primary" data-route="programs/pharmacy">En savoir plus</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section" style="background: var(--light-color);">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Actualités & Blog</h2>
                        <p class="section-subtitle">Suivez l'actualité de notre institut et les dernières innovations en santé</p>
                    </div>
                    
                    <div class="grid grid-2">
                        ${this.blogPosts.slice(0, 4).map(post => `
                            <article class="blog-post">
                                <div class="blog-post-image">
                                    <i class="fas fa-image"></i>
                                </div>
                                <div class="blog-post-content">
                                    <div class="blog-post-meta">
                                        <span class="blog-post-category">${this.getCategoryName(post.category)}</span>
                                        <span><i class="fas fa-calendar"></i> ${post.date}</span>
                                        <span><i class="fas fa-user"></i> ${post.author}</span>
                                    </div>
                                    <h3 class="blog-post-title">${post.title}</h3>
                                    <p class="blog-post-excerpt">${post.excerpt}</p>
                                    <a href="#blog/${post.id}" class="read-more">
                                        Lire la suite <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                    
                    <div class="text-center mt-40">
                        <a href="#announcements" class="btn btn-primary" data-route="announcements">
                            <i class="fas fa-newspaper"></i> Voir toutes les actualités
                        </a>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Pourquoi Choisir l'ISSS ?</h2>
                    </div>
                    
                    <div class="grid grid-3">
                        <div class="card">
                            <div class="card-icon" style="background: #9b59b6;">
                                <i class="fas fa-award"></i>
                            </div>
                            <h3 class="card-title">Excellence Académique</h3>
                            <p class="card-description">Programmes accrédités et reconnus internationalement avec un corps professoral d'exception.</p>
                        </div>
                        
                        <div class="card">
                            <div class="card-icon" style="background: #f39c12;">
                                <i class="fas fa-microscope"></i>
                            </div>
                            <h3 class="card-title">Recherche de Pointe</h3>
                            <p class="card-description">Laboratoires modernes et projets de recherche innovants en collaboration avec l'industrie.</p>
                        </div>
                        
                        <div class="card">
                            <div class="card-icon" style="background: #1abc9c;">
                                <i class="fas fa-hospital"></i>
                            </div>
                            <h3 class="card-title">Partenariats Hospitaliers</h3>
                            <p class="card-description">Stages pratiques dans les meilleurs établissements de santé de la région.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
        
        this.renderContent(content);
    }

    renderAbout() {
        const content = `
            <section class="hero" style="background: linear-gradient(135deg, var(--secondary-color), var(--dark-color));">
                <div class="hero-content">
                    <h1>À Propos de l'ISSS</h1>
                    <p>Une institution d'excellence dédiée à la formation des professionnels de santé depuis plus de 30 ans</p>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="grid grid-2">
                        <div class="card">
                            <h3 class="card-title" style="color: var(--primary-color);">Notre Mission</h3>
                            <p class="card-description">Former des professionnels de santé compétents, éthiques et innovants, capables de répondre aux défis sanitaires contemporains et futurs. Nous nous engageons à offrir une formation d'excellence alliant théorie, pratique et recherche.</p>
                        </div>
                        
                        <div class="card">
                            <h3 class="card-title" style="color: var(--success-color);">Notre Vision</h3>
                            <p class="card-description">Être l'institution de référence en formation des sciences de la santé, reconnue pour l'innovation pédagogique, la qualité de la recherche et l'impact positif de nos diplômés sur la société.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section" style="background: var(--light-color);">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Nos Valeurs</h2>
                    </div>
                    
                    <div class="grid grid-4">
                        <div class="card text-center">
                            <div class="card-icon" style="background: var(--danger-color);">
                                <i class="fas fa-heart"></i>
                            </div>
                            <h3 class="card-title">Humanité</h3>
                            <p class="card-description">Placer l'humain au cœur de nos préoccupations et former des soignants empathiques.</p>
                        </div>
                        
                        <div class="card text-center">
                            <div class="card-icon" style="background: var(--primary-color);">
                                <i class="fas fa-star"></i>
                            </div>
                            <h3 class="card-title">Excellence</h3>
                            <p class="card-description">Viser l'excellence dans tous nos domaines d'activité : formation, recherche et service.</p>
                        </div>
                        
                        <div class="card text-center">
                            <div class="card-icon" style="background: var(--success-color);">
                                <i class="fas fa-handshake"></i>
                            </div>
                            <h3 class="card-title">Collaboration</h3>
                            <p class="card-description">Favoriser le travail en équipe et les partenariats pour une approche interdisciplinaire.</p>
                        </div>
                        
                        <div class="card text-center">
                            <div class="card-icon" style="background: var(--warning-color);">
                                <i class="fas fa-lightbulb"></i>
                            </div>
                            <h3 class="card-title">Innovation</h3>
                            <p class="card-description">Intégrer les nouvelles technologies et méthodes pédagogiques innovantes.</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
        
        this.renderContent(content);
    }

    renderHistory() {
        const content = `
            <section class="hero" style="background: linear-gradient(135deg, var(--primary-color), var(--accent-color));">
                <div class="hero-content">
                    <h1>Notre Histoire</h1>
                    <p>Plus de 30 ans d'excellence en formation des sciences de la santé</p>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="timeline">
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">1990</div>
                                <h3>Fondation de l'Institut</h3>
                                <p>Création de l'ISSS avec la première promotion de 50 étudiants en sciences infirmières. Vision pionnière d'une formation moderne et humaniste.</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">1995</div>
                                <h3>Expansion des Formations</h3>
                                <p>Ouverture des filières Médecine et Pharmacie. Premiers partenariats avec les hôpitaux universitaires de la région.</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">2000</div>
                                <h3>Centre de Recherche</h3>
                                <p>Inauguration du centre de recherche en sciences de la santé. Premiers projets de recherche financés par l'État.</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">2005</div>
                                <h3>Accréditation Internationale</h3>
                                <p>Obtention de l'accréditation internationale. Programmes d'échange avec des universités européennes et nord-américaines.</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">2010</div>
                                <h3>Campus Moderne</h3>
                                <p>Construction du nouveau campus avec laboratoires de pointe, centre de simulation médicale et bibliothèque numérique.</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">2015</div>
                                <h3>Innovation Pédagogique</h3>
                                <p>Lancement des programmes de formation en ligne et intégration des technologies de réalité virtuelle dans l'enseignement.</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">2020</div>
                                <h3>Adaptation Digitale</h3>
                                <p>Transformation numérique complète pendant la pandémie. Développement de plateformes d'apprentissage hybrides innovantes.</p>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-content">
                                <div class="timeline-year">2024</div>
                                <h3>Excellence Reconnue</h3>
                                <p>Classement parmi les 10 meilleures institutions de formation en sciences de la santé. Plus de 12,000 diplômés dans le monde.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
        
        this.renderContent(content);
    }

    renderPrograms() {
        const content = `
            <section class="hero" style="background: linear-gradient(135deg, var(--success-color), var(--primary-color));">
                <div class="hero-content">
                    <h1>Nos Formations</h1>
                    <p>Des programmes d'excellence pour former les professionnels de santé de demain</p>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="grid grid-2">
                        <div class="card">
                            <div class="card-icon" style="background: var(--danger-color);">
                                <i class="fas fa-heartbeat"></i>
                            </div>
                            <h3 class="card-title">Sciences Infirmières</h3>
                            <p class="card-description">Formation complète en soins infirmiers avec spécialisations multiples</p>
                            <div class="mb-20">
                                <span class="badge">Licence</span>
                                <span class="badge">Master</span>
                                <span class="badge">Doctorat</span>
                            </div>
                            <ul class="card-features">
                                <li>Soins généraux et spécialisés</li>
                                <li>Simulation haute fidélité</li>
                                <li>Stages hospitaliers</li>
                                <li>Recherche en soins</li>
                            </ul>
                            <a href="#programs/nursing" class="btn btn-primary" data-route="programs/nursing">Découvrir</a>
                        </div>

                        <div class="card">
                            <div class="card-icon" style="background: var(--primary-color);">
                                <i class="fas fa-stethoscope"></i>
                            </div>
                            <h3 class="card-title">Médecine</h3>
                            <p class="card-description">Cursus médical complet avec approche moderne et innovante</p>
                            <div class="mb-20">
                                <span class="badge">Doctorat</span>
                                <span class="badge">Spécialisations</span>
                            </div>
                            <ul class="card-features">
                                <li>Formation clinique approfondie</li>
                                <li>Recherche médicale</li>
                                <li>Technologies de pointe</li>
                                <li>Partenariats hospitaliers</li>
                            </ul>
                            <a href="#programs/medicine" class="btn btn-primary" data-route="programs/medicine">Découvrir</a>
                        </div>

                        <div class="card">
                            <div class="card-icon" style="background: var(--success-color);">
                                <i class="fas fa-pills"></i>
                            </div>
                            <h3 class="card-title">Pharmacie</h3>
                            <p class="card-description">Formation pharmaceutique complète et recherche en développement de médicaments</p>
                            <div class="mb-20">
                                <span class="badge">Doctorat</span>
                                <span class="badge">Recherche</span>
                            </div>
                            <ul class="card-features">
                                <li>Pharmacie clinique</li>
                                <li>Développement de médicaments</li>
                                <li>Pharmacovigilance</li>
                                <li>Industrie pharmaceutique</li>
                            </ul>
                            <a href="#programs/pharmacy" class="btn btn-primary" data-route="programs/pharmacy">Découvrir</a>
                        </div>

                        <div class="card">
                            <div class="card-icon" style="background: var(--warning-color);">
                                <i class="fas fa-running"></i>
                            </div>
                            <h3 class="card-title">Kinésithérapie</h3>
                            <p class="card-description">Formation en rééducation et thérapie physique moderne</p>
                            <div class="mb-20">
                                <span class="badge">Licence</span>
                                <span class="badge">Master</span>
                            </div>
                            <ul class="card-features">
                                <li>Rééducation fonctionnelle</li>
                                <li>Thérapie manuelle</li>
                                <li>Sport et santé</li>
                                <li>Technologies de rééducation</li>
                            </ul>
                            <a href="#programs/physiotherapy" class="btn btn-primary" data-route="programs/physiotherapy">Découvrir</a>
                        </div>

                        <div class="card">
                            <div class="card-icon" style="background: var(--accent-color);">
                                <i class="fas fa-users"></i>
                            </div>
                            <h3 class="card-title">Santé Publique</h3>
                            <p class="card-description">Formation en épidémiologie, prévention et gestion des systèmes de santé</p>
                            <div class="mb-20">
                                <span class="badge">Master</span>
                                <span class="badge">Doctorat</span>
                            </div>
                            <ul class="card-features">
                                <li>Épidémiologie</li>
                                <li>Politiques de santé</li>
                                <li>Prévention</li>
                                <li>Santé communautaire</li>
                            </ul>
                            <a href="#programs/public-health" class="btn btn-primary" data-route="programs/public-health">Découvrir</a>
                        </div>

                        <div class="card">
                            <div class="card-icon" style="background: var(--secondary-color);">
                                <i class="fas fa-microscope"></i>
                            </div>
                            <h3 class="card-title">Analyses Médicales</h3>
                            <p class="card-description">Formation en biologie médicale et techniques de laboratoire</p>
                            <div class="mb-20">
                                <span class="badge">Licence</span>
                                <span class="badge">Master</span>
                            </div>
                            <ul class="card-features">
                                <li>Biologie clinique</li>
                                <li>Microbiologie</li>
                                <li>Biochimie médicale</li>
                                <li>Technologies de pointe</li>
                            </ul>
                            <a href="#programs/laboratory" class="btn btn-primary" data-route="programs/laboratory">Découvrir</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section" style="background: var(--light-color);">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Niveaux de Formation</h2>
                    </div>
                    
                    <div class="grid grid-3">
                        <div class="card text-center">
                            <div class="card-icon">
                                <i class="fas fa-graduation-cap"></i>
                            </div>
                            <h3 class="card-title">Licence (Bac+3)</h3>
                            <p class="card-description">Formation fondamentale avec stages pratiques et initiation à la recherche</p>
                        </div>
                        
                        <div class="card text-center">
                            <div class="card-icon">
                                <i class="fas fa-user-graduate"></i>
                            </div>
                            <h3 class="card-title">Master (Bac+5)</h3>
                            <p class="card-description">Spécialisation avancée avec projets de recherche et stages en milieu professionnel</p>
                        </div>
                        
                        <div class="card text-center">
                            <div class="card-icon">
                                <i class="fas fa-award"></i>
                            </div>
                            <h3 class="card-title">Doctorat (Bac+8)</h3>
                            <p class="card-description">Formation à la recherche et expertise de haut niveau dans le domaine choisi</p>
                        </div>
                    </div>
                </div>
            </section>
        `;
        
        this.renderContent(content);
    }

    renderFaculty() {
        const content = `
            <section class="hero" style="background: linear-gradient(135deg, var(--accent-color), var(--secondary-color));">
                <div class="hero-content">
                    <h1>Notre Corps Enseignant</h1>
                    <p>Des professeurs et chercheurs d'exception au service de votre formation</p>
                </div>
            </section>

            <section class="stats">
                <div class="container">
                    <div class="grid grid-4">
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-chalkboard-teacher"></i>
                            </div>
                            <div class="stat-number">120+</div>
                            <div class="stat-label">Enseignants</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-microscope"></i>
                            </div>
                            <div class="stat-number">85%</div>
                            <div class="stat-label">Docteurs</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-globe"></i>
                            </div>
                            <div class="stat-number">15:1</div>
                            <div class="stat-label">Ratio Étudiant/Enseignant</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-icon">
                                <i class="fas fa-book"></i>
                            </div>
                            <div class="stat-number">200+</div>
                            <div class="stat-label">Publications/An</div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="section-header">
                        <h2 class="section-title">Direction et Professeurs Principaux</h2>
                    </div>
                    
                    <div class="faculty-grid">
                        <div class="faculty-card">
                            <div class="faculty-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="faculty-name">Dr. Marie Dubois</div>
                            <div class="faculty-title">Directrice Générale</div>
                            <div class="faculty-bio">Ancienne chef de service en cardiologie, spécialiste en management hospitalier. 25 ans d'expérience dans l'enseignement supérieur.</div>
                        </div>
                        
                        <div class="faculty-card">
                            <div class="faculty-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="faculty-name">Prof. Jean Martin</div>
                            <div class="faculty-title">Doyen de la Faculté de Médecine</div>
                            <div class="faculty-bio">Professeur en neurologie, chercheur reconnu en neurosciences. Auteur de plus de 150 publications scientifiques.</div>
                        </div>
                        
                        <div class="faculty-card">
                            <div class="faculty-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="faculty-name">Dr. Sophie Laurent</div>
                            <div class="faculty-title">Responsable Sciences Infirmières</div>
                            <div class="faculty-bio">Experte en soins critiques et simulation médicale. Pionnière de l'innovation pédagogique en sciences infirmières.</div>
                        </div>
                        
                        <div class="faculty-card">
                            <div class="faculty-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="faculty-name">Prof. Ahmed Benali</div>
                            <div class="faculty-title">Directeur de la Recherche</div>
                            <div class="faculty-bio">Spécialiste en pharmacologie moléculaire. Directeur de 15 projets de recherche internationaux.</div>
                        </div>
                        
                        <div class="faculty-card">
                            <div class="faculty-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="faculty-name">Dr. Claire Moreau</div>
                            <div class="faculty-title">Chef du Département Pharmacie</div>
                            <div class="faculty-bio">Pharmacienne hospitalière, experte en pharmacovigilance et développement de médicaments innovants.</div>
                        </div>
                        
                        <div class="faculty-card">
                            <div class="faculty-avatar">
                                <i class="fas fa-user"></i>
                            </div>
                            <div class="faculty-name">Dr. Pierre Rousseau</div>
                            <div class="faculty-title">Responsable Kinésithérapie</div>
                            <div class="faculty-bio">Kinésithérapeute du sport, spécialiste en rééducation fonctionnelle et nouvelles technologies de réhabilitation.</div>
                        </div>
                    </div>
                </div>
            </section>
        `;
        
        this.renderContent(content);
    }

    renderAnnouncements() {
        const content = `
            <section class="hero" style="background: linear-gradient(135deg, var(--warning-color), var(--danger-color));">
                <div class="hero-content">
                    <h1>Actualités & Annonces</h1>
                    <p>Restez informé de toute l'actualité de l'ISSS et du monde de la santé</p>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="grid grid-2">
                        ${this.blogPosts.map(post => `
                            <article class="blog-post">
                                <div class="blog-post-image">
                                    <i class="fas fa-image"></i>
                                </div>
                                <div class="blog-post-content">
                                    <div class="blog-post-meta">
                                        <span class="blog-post-category">${this.getCategoryName(post.category)}</span>
                                        <span><i class="fas fa-calendar"></i> ${post.date}</span>
                                        <span><i class="fas fa-user"></i> ${post.author}</span>
                                    </div>
                                    <h3 class="blog-post-title">${post.title}</h3>
                                    <p class="blog-post-excerpt">${post.excerpt}</p>
                                    <a href="#blog/${post.id}" class="read-more">
                                        Lire la suite <i class="fas fa-arrow-right"></i>
                                    </a>
                                </div>
                            </article>
                        `).join('')}
                    </div>
                </div>
            </section>
        `;
        
        this.renderContent(content);
    }

    renderContact() {
        const content = `
            <section class="hero" style="background: linear-gradient(135deg, var(--secondary-color), var(--dark-color));">
                <div class="hero-content">
                    <h1>Contactez-Nous</h1>
                    <p>Notre équipe est à votre disposition pour répondre à toutes vos questions</p>
                </div>
            </section>

            <section class="section">
                <div class="container">
                    <div class="grid grid-2">
                        <div class="form-container">
                            <h2 class="mb-30">Envoyez-nous un message</h2>
                            <form class="contact-form">
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="firstName">Prénom</label>
                                        <input type="text" id="firstName" name="firstName" required>
                                    </div>
                                    <div class="form-group">
                                        <label for="lastName">Nom</label>
                                        <input type="text" id="lastName" name="lastName" required>
                                    </div>
                                </div>
                                
                                <div class="form-group">
                                    <label for="email">Email</label>
                                    <input type="email" id="email" name="email" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="phone">Téléphone</label>
                                    <input type="tel" id="phone" name="phone">
                                </div>
                                
                                <div class="form-group">
                                    <label for="subject">Sujet</label>
                                    <select id="subject" name="subject" required>
                                        <option value="">Choisissez un sujet</option>
                                        <option value="admissions">Admissions</option>
                                        <option value="programs">Informations sur les programmes</option>
                                        <option value="research">Recherche</option>
                                        <option value="partnerships">Partenariats</option>
                                        <option value="other">Autre</option>
                                    </select>
                                </div>
                                
                                <div class="form-group">
                                    <label for="message">Message</label>
                                    <textarea id="message" name="message" placeholder="Votre message..." required></textarea>
                                </div>
                                
                                <button type="submit" class="btn btn-primary" style="width: 100%;">
                                    <i class="fas fa-paper-plane"></i> Envoyer le message
                                </button>
                            </form>
                        </div>

                        <div>
                            <div class="card mb-30">
                                <h3 class="card-title">
                                    <i class="fas fa-map-marker-alt" style="color: var(--primary-color);"></i>
                                    Adresse
                                </h3>
                                <p class="card-description">
                                    123 Avenue de la Santé<br>
                                    75001 Paris, France
                                </p>
                            </div>

                            <div class="card mb-30">
                                <h3 class="card-title">
                                    <i class="fas fa-phone" style="color: var(--success-color);"></i>
                                    Téléphone
                                </h3>
                                <p class="card-description">
                                    <strong>Standard :</strong> +33 1 23 45 67 89<br>
                                    <strong>Admissions :</strong> +33 1 23 45 67 90<br>
                                    <strong>Recherche :</strong> +33 1 23 45 67 91
                                </p>
                            </div>

                            <div class="card mb-30">
                                <h3 class="card-title">
                                    <i class="fas fa-envelope" style="color: var(--accent-color);"></i>
                                    Email
                                </h3>
                                <p class="card-description">
                                    <strong>Contact général :</strong> contact@isss.edu<br>
                                    <strong>Admissions :</strong> admissions@isss.edu<br>
                                    <strong>Recherche :</strong> recherche@isss.edu
                                </p>
                            </div>

                            <div class="card">
                                <h3 class="card-title">
                                    <i class="fas fa-clock" style="color: var(--warning-color);"></i>
                                    Horaires
                                </h3>
                                <p class="card-description">
                                    <strong>Lundi - Vendredi :</strong> 8h00 - 18h00<br>
                                    <strong>Samedi :</strong> 9h00 - 12h00<br>
                                    <strong>Dimanche :</strong> Fermé
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `;
        
        this.renderContent(content);
    }

    // Méthodes utilitaires
    getCategoryName(category) {
        const categories = {
            'formation': 'Formation',
            'recherche': 'Recherche',
            'vie-etudiante': 'Vie Étudiante',
            'actualites': 'Actualités',
            'evenements': 'Événements'
        };
        return categories[category] || 'Actualités';
    }

    handleContactForm(form) {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        // Simulation d'envoi
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('Merci pour votre message ! Nous vous répondrons dans les plus brefs délais.');
            form.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    render404() {
        const content = `
            <section class="section">
                <div class="container text-center">
                    <h1 style="font-size: 4rem; color: var(--danger-color); margin-bottom: 20px;">404</h1>
                    <h2 style="margin-bottom: 20px;">Page non trouvée</h2>
                    <p style="color: var(--text-light); margin-bottom: 30px;">La page que vous recherchez n'existe pas.</p>
                    <a href="#home" class="btn btn-primary" data-route="home">
                        <i class="fas fa-home"></i> Retour à l'accueil
                    </a>
                </div>
            </section>
        `;
        this.renderContent(content);
    }

    // Renderers pour les autres pages (versions simplifiées)
    renderMission() { this.renderContent('<div class="section"><div class="container"><h1>Mission & Vision</h1><p>Contenu de la mission...</p></div></div>'); }
    renderLeadership() { this.renderContent('<div class="section"><div class="container"><h1>Direction</h1><p>Équipe dirigeante...</p></div></div>'); }
    renderAccreditation() { this.renderContent('<div class="section"><div class="container"><h1>Accréditations</h1><p>Nos certifications...</p></div></div>'); }
    renderNursing() { this.renderContent('<div class="section"><div class="container"><h1>Sciences Infirmières</h1><p>Programme détaillé...</p></div></div>'); }
    renderMedicine() { this.renderContent('<div class="section"><div class="container"><h1>Médecine</h1><p>Cursus médical...</p></div></div>'); }
    renderPharmacy() { this.renderContent('<div class="section"><div class="container"><h1>Pharmacie</h1><p>Formation pharmaceutique...</p></div></div>'); }
    renderPhysiotherapy() { this.renderContent('<div class="section"><div class="container"><h1>Kinésithérapie</h1><p>Formation en kinésithérapie...</p></div></div>'); }
    renderPublicHealth() { this.renderContent('<div class="section"><div class="container"><h1>Santé Publique</h1><p>Programme de santé publique...</p></div></div>'); }
    renderLaboratory() { this.renderContent('<div class="section"><div class="container"><h1>Analyses Médicales</h1><p>Formation en laboratoire...</p></div></div>'); }
    renderAdmissions() { this.renderContent('<div class="section"><div class="container"><h1>Admissions</h1><p>Processus d\'admission...</p></div></div>'); }
    renderUndergraduate() { this.renderContent('<div class="section"><div class="container"><h1>Licence</h1><p>Admissions licence...</p></div></div>'); }
    renderGraduate() { this.renderContent('<div class="section"><div class="container"><h1>Master</h1><p>Admissions master...</p></div></div>'); }
    renderDoctoral() { this.renderContent('<div class="section"><div class="container"><h1>Doctorat</h1><p>Admissions doctorat...</p></div></div>'); }
    renderInternational() { this.renderContent('<div class="section"><div class="container"><h1>Étudiants Internationaux</h1><p>Informations internationales...</p></div></div>'); }
    renderScholarships() { this.renderContent('<div class="section"><div class="container"><h1>Bourses</h1><p>Programmes de bourses...</p></div></div>'); }
    renderResearch() { this.renderContent('<div class="section"><div class="container"><h1>Recherche</h1><p>Nos projets de recherche...</p></div></div>'); }
    renderStudentLife() { this.renderContent('<div class="section"><div class="container"><h1>Vie Étudiante</h1><p>Activités étudiantes...</p></div></div>'); }
    renderStudentPortal() { this.renderContent('<div class="section"><div class="container"><h1>Portail Étudiant</h1><p>Accès au portail...</p></div></div>'); }
    renderLibrary() { this.renderContent('<div class="section"><div class="container"><h1>Bibliothèque</h1><p>Ressources documentaires...</p></div></div>'); }
    renderCalendar() { this.renderContent('<div class="section"><div class="container"><h1>Calendrier</h1><p>Calendrier académique...</p></div></div>'); }
    renderCareers() { this.renderContent('<div class="section"><div class="container"><h1>Carrières</h1><p>Services carrières...</p></div></div>'); }
    renderHealthCenter() { this.renderContent('<div class="section"><div class="container"><h1>Centre de Santé</h1><p>Services de santé...</p></div></div>'); }
}

// Initialisation de l'application
document.addEventListener('DOMContentLoaded', () => {
    new HealthInstituteBlog();
});

// Utilitaires pour les animations et effets
document.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.background = '#fff';
        header.style.backdropFilter = 'none';
    }
});

// Smooth scroll pour les liens internes
document.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && e.target.getAttribute('href')?.startsWith('#') && !e.target.hasAttribute('data-route')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').slice(1);
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});