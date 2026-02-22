// ============================================
// Local Job Finder - Main JavaScript File
// ============================================

// Translations Object - All Languages
const translations = {
    en: {
        siteTitle: "Local Job Finder",
        tagline: "Connect with Skilled Local Workers",
        home: "Home",
        findWorkers: "Find Workers",
        postJob: "Post a Job",
        about: "About",
        heroTitle: "Find Trusted Local Workers Near You",
        heroSubtitle: "Plumbers, Electricians, Carpenters & More",
        searchButton: "Search Now",
        filterTitle: "Filter Workers",
        profession: "Profession",
        location: "Location",
        language: "Language",
        allProfessions: "All Professions",
        allLocations: "All Locations",
        allLanguages: "All Languages",
        plumber: "Plumber",
        electrician: "Electrician",
        carpenter: "Carpenter",
        english: "English",
        spanish: "Spanish",
        hindi: "Hindi",
        arabic: "Arabic",
        chinese: "Chinese",
        portuguese: "Portuguese",
        experience: "years experience",
        perHour: "/hour",
        contactButton: "Contact",
        available: "Available",
        notAvailable: "Not Available",
        postJobTitle: "Post a New Job",
        customerName: "Your Name",
        customerPhone: "Phone Number",
        serviceType: "Service Type",
        description: "Job Description",
        jobLocation: "Location",
        budget: "Budget ($)",
        submitJob: "Submit Job",
        namePlaceholder: "Enter your name",
        phonePlaceholder: "Enter phone number",
        descPlaceholder: "Describe the job...",
        locationPlaceholder: "Enter your location",
        budgetPlaceholder: "Enter budget",
        statsWorkers: "Skilled Workers",
        statsJobs: "Jobs Posted",
        statsPending: "Pending Jobs",
        noWorkers: "No workers found matching your criteria",
        jobSuccess: "Job posted successfully!",
        selectProfession: "Select service type",
        footerText: "© 2024 Local Job Finder. All rights reserved."
    },
    
    es: {
        siteTitle: "Buscador de Trabajo Local",
        tagline: "Conecta con Trabajadores Locales Calificados",
        home: "Inicio",
        findWorkers: "Buscar Trabajadores",
        postJob: "Publicar Trabajo",
        about: "Acerca de",
        heroTitle: "Encuentra Trabajadores Locales de Confianza",
        heroSubtitle: "Plomeros, Electricistas, Carpinteros y Más",
        searchButton: "Buscar Ahora",
        filterTitle: "Filtrar Trabajadores",
        profession: "Profesión",
        location: "Ubicación",
        language: "Idioma",
        allProfessions: "Todas las Profesiones",
        allLocations: "Todas las Ubicaciones",
        allLanguages: "Todos los Idiomas",
        plumber: "Plomero",
        electrician: "Electricista",
        carpenter: "Carpintero",
        english: "Inglés",
        spanish: "Español",
        hindi: "Hindi",
        arabic: "Árabe",
        chinese: "Chino",
        portuguese: "Portugués",
        experience: "años de experiencia",
        perHour: "/hora",
        contactButton: "Contactar",
        available: "Disponible",
        notAvailable: "No Disponible",
        postJobTitle: "Publicar un Nuevo Trabajo",
        customerName: "Tu Nombre",
        customerPhone: "Número de Teléfono",
        serviceType: "Tipo de Servicio",
        description: "Descripción del Trabajo",
        jobLocation: "Ubicación",
        budget: "Presupuesto ($)",
        submitJob: "Enviar Trabajo",
        namePlaceholder: "Ingresa tu nombre",
        phonePlaceholder: "Ingresa número de teléfono",
        descPlaceholder: "Describe el trabajo...",
        locationPlaceholder: "Ingresa tu ubicación",
        budgetPlaceholder: "Ingresa presupuesto",
        statsWorkers: "Trabajadores Calificados",
        statsJobs: "Trabajos Publicados",
        statsPending: "Trabajos Pendientes",
        noWorkers: "No se encontraron trabajadores con tus criterios",
        jobSuccess: "¡Trabajo publicado exitosamente!",
        selectProfession: "Seleccionar tipo de servicio",
        footerText: "© 2024 Buscador de Trabajo Local. Todos los derechos reservados."
    },
    
    hi: {
        siteTitle: "स्थानीय नौकरी खोजकर्ता",
        tagline: "कुशल स्थानीय श्रमिकों से जुड़ें",
        home: "होम",
        findWorkers: "श्रमिक खोजें",
        postJob: "नौकरी पोस्ट करें",
        about: "हमारे बारे में",
        heroTitle: "अपने पास विश्वसनीय स्थानीय श्रमिकों को खोजें",
        heroSubtitle: "प्लंबर, इलेक्ट्रीशियन, कारपेंटर और अधिक",
        searchButton: "अभी खोजें",
        filterTitle: "श्रमिक फ़िल्टर करें",
        profession: "पेशा",
        location: "स्थान",
        language: "भाषा",
        allProfessions: "सभी पेशे",
        allLocations: "सभी स्थान",
        allLanguages: "सभी भाषाएं",
        plumber: "प्लंबर",
        electrician: "इलेक्ट्रीशियन",
        carpenter: "कारपेंटर",
        english: "अंग्रेज़ी",
        spanish: "स्पेनिश",
        hindi: "हिंदी",
        arabic: "अरबी",
        chinese: "चीनी",
        portuguese: "पुर्तगाली",
        experience: "साल का अनुभव",
        perHour: "/घंटा",
        contactButton: "संपर्क करें",
        available: "उपलब्ध",
        notAvailable: "अनुपलब्ध",
        postJobTitle: "नई नौकरी पोस्ट करें",
        customerName: "आपका नाम",
        customerPhone: "फ़ोन नंबर",
        serviceType: "सेवा प्रकार",
        description: "नौकरी विवरण",
        jobLocation: "स्थान",
        budget: "बजट ($)",
        submitJob: "नौकरी सबमिट करें",
        namePlaceholder: "अपना नाम दर्ज करें",
        phonePlaceholder: "फ़ोन नंबर दर्ज करें",
        descPlaceholder: "नौकरी का वर्णन करें...",
        locationPlaceholder: "अपना स्थान दर्ज करें",
        budgetPlaceholder: "बजट दर्ज करें",
        statsWorkers: "कुशल श्रमिक",
        statsJobs: "पोस्ट की गई नौकरियां",
        statsPending: "लंबित नौकरियां",
        noWorkers: "आपके मानदंडों से मेल खाने वाले कोई श्रमिक नहीं मिले",
        jobSuccess: "नौकरी सफलतापूर्वक पोस्ट की गई!",
        selectProfession: "सेवा प्रकार चुनें",
        footerText: "© 2024 स्थानीय नौकरी खोजकर्ता। सर्वाधिकार सुरक्षित।"
    },
    
    ar: {
        siteTitle: "باحث العمل المحلي",
        tagline: "تواصل مع العمال المحليين المهرة",
        home: "الرئيسية",
        findWorkers: "البحث عن عمال",
        postJob: "نشر وظيفة",
        about: "معلومات عنا",
        heroTitle: "اعثر على عمال محليين موثوقين بالقرب منك",
        heroSubtitle: "سباكين، كهربائيين، نجارين والمزيد",
        searchButton: "بحث الآن",
        filterTitle: "تصفية العمال",
        profession: "المهنة",
        location: "الموقع",
        language: "اللغة",
        allProfessions: "جميع المهن",
        allLocations: "جميع المواقع",
        allLanguages: "جميع اللغات",
        plumber: "سباك",
        electrician: "كهربائي",
        carpenter: "نجار",
        english: "الإنجليزية",
        spanish: "الإسبانية",
        hindi: "الهندية",
        arabic: "العربية",
        chinese: "الصينية",
        portuguese: "البرتغالية",
        experience: "سنوات من الخبرة",
        perHour: "/ساعة",
        contactButton: "اتصال",
        available: "متاح",
        notAvailable: "غير متاح",
        postJobTitle: "نشر وظيفة جديدة",
        customerName: "اسمك",
        customerPhone: "رقم الهاتف",
        serviceType: "نوع الخدمة",
        description: "وصف الوظيفة",
        jobLocation: "الموقع",
        budget: "الميزانية ($)",
        submitJob: "إرسال الوظيفة",
        namePlaceholder: "أدخل اسمك",
        phonePlaceholder: "أدخل رقم الهاتف",
        descPlaceholder: "وصف الوظيفة...",
        locationPlaceholder: "أدخل موقعك",
        budgetPlaceholder: "أدخل الميزانية",
        statsWorkers: "عمال مهرة",
        statsJobs: "وظائف منشورة",
        statsPending: "وظائف معلقة",
        noWorkers: "لم يتم العثور على عمال يطابقون معاييرك",
        jobSuccess: "تم نشر الوظيفة بنجاح!",
        selectProfession: "اختر نوع الخدمة",
        footerText: "© 2024 باحث العمل المحلي. جميع الحقوق محفوظة."
    },
    
    zh: {
        siteTitle: "本地工作搜索",
        tagline: "与熟练的本地工人联系",
        home: "首页",
        findWorkers: "寻找工人",
        postJob: "发布工作",
        about: "关于我们",
        heroTitle: "在您附近找到可靠的本地工人",
        heroSubtitle: "水管工、电工、木工及更多",
        searchButton: "立即搜索",
        filterTitle: "筛选工人",
        profession: "职业",
        location: "位置",
        language: "语言",
        allProfessions: "所有职业",
        allLocations: "所有位置",
        allLanguages: "所有语言",
        plumber: "水管工",
        electrician: "电工",
        carpenter: "木工",
        english: "英语",
        spanish: "西班牙语",
        hindi: "印地语",
        arabic: "阿拉伯语",
        chinese: "中文",
        portuguese: "葡萄牙语",
        experience: "年经验",
        perHour: "/小时",
        contactButton: "联系",
        available: "可用",
        notAvailable: "不可用",
        postJobTitle: "发布新工作",
        customerName: "您的姓名",
        customerPhone: "电话号码",
        serviceType: "服务类型",
        description: "工作描述",
        jobLocation: "位置",
        budget: "预算 ($)",
        submitJob: "提交工作",
        namePlaceholder: "输入您的姓名",
        phonePlaceholder: "输入电话号码",
        descPlaceholder: "描述工作...",
        locationPlaceholder: "输入您的位置",
        budgetPlaceholder: "输入预算",
        statsWorkers: "技术工人",
        statsJobs: "发布的工作",
        statsPending: "待处理工作",
        noWorkers: "没有找到符合您条件的工人",
        jobSuccess: "工作发布成功！",
        selectProfession: "选择服务类型",
        footerText: "© 2024 本地工作搜索。保留所有权利。"
    },
    
    pt: {
        siteTitle: "Localizador de Trabalho Local",
        tagline: "Conecte-se com Trabalhadores Locais Qualificados",
        home: "Início",
        findWorkers: "Encontrar Trabalhadores",
        postJob: "Publicar Trabalho",
        about: "Sobre",
        heroTitle: "Encontre Trabalhadores Locais Confiáveis Perto de Você",
        heroSubtitle: "Encanadores, Eletricistas, Carpinteiros e Mais",
        searchButton: "Buscar Agora",
        filterTitle: "Filtrar Trabalhadores",
        profession: "Profissão",
        location: "Localização",
        language: "Idioma",
        allProfessions: "Todas as Profissões",
        allLocations: "Todas as Localizações",
        allLanguages: "Todos os Idiomas",
        plumber: "Encanador",
        electrician: "Eletricista",
        carpenter: "Carpinteiro",
        english: "Inglês",
        spanish: "Espanhol",
        hindi: "Hindi",
        arabic: "Árabe",
        chinese: "Chinês",
        portuguese: "Português",
        experience: "anos de experiência",
        perHour: "/hora",
        contactButton: "Contatar",
        available: "Disponível",
        notAvailable: "Indisponível",
        postJobTitle: "Publicar um Novo Trabalho",
        customerName: "Seu Nome",
        customerPhone: "Número de Telefone",
        serviceType: "Tipo de Serviço",
        description: "Descrição do Trabalho",
        jobLocation: "Localização",
        budget: "Orçamento ($)",
        submitJob: "Enviar Trabalho",
        namePlaceholder: "Digite seu nome",
        phonePlaceholder: "Digite o número de telefone",
        descPlaceholder: "Descreva o trabalho...",
        locationPlaceholder: "Digite sua localização",
        budgetPlaceholder: "Digite o orçamento",
        statsWorkers: "Trabalhadores Qualificados",
        statsJobs: "Trabalhos Publicados",
        statsPending: "Trabalhos Pendentes",
        noWorkers: "Nenhum trabalhador encontrado com seus critérios",
        jobSuccess: "Trabalho publicado com sucesso!",
        selectProfession: "Selecione o tipo de serviço",
        footerText: "© 2024 Localizador de Trabalho Local. Todos os direitos reservados."
    }
};

// Global variables
let currentLanguage = 'en';
let workersData = [];

// ============================================
// Initialize the app
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    loadWorkers();
    loadStats();
    setupEventListeners();
});

// ============================================
// Setup event listeners
// ============================================
function setupEventListeners() {
    // Language change
    const languageSelect = document.getElementById('languageSelect');
    if (languageSelect) {
        languageSelect.addEventListener('change', function(e) {
            changeLanguage(e.target.value);
        });
    }
    
    // Job form submission
    const jobForm = document.getElementById('jobForm');
    if (jobForm) {
        jobForm.addEventListener('submit', submitJob);
    }
    
    // Auto-apply filters on change
    const professionFilter = document.getElementById('professionFilter');
    const locationFilter = document.getElementById('locationFilter');
    const languageFilter = document.getElementById('languageFilter');
    
    if (professionFilter) {
        professionFilter.addEventListener('change', applyFilters);
    }
    if (locationFilter) {
        locationFilter.addEventListener('change', applyFilters);
    }
    if (languageFilter) {
        languageFilter.addEventListener('change', applyFilters);
    }
}

// ============================================
// Change language
// ============================================
function changeLanguage(lang) {
    currentLanguage = lang;
    updateTranslations();
    loadWorkers(); // Reload workers to update their display
}

// ============================================
// Update all translations on the page
// ============================================
function updateTranslations() {
    const t = translations[currentLanguage];
    
    // Update all elements with data-i18n attribute
    const i18nElements = document.querySelectorAll('[data-i18n]');
    i18nElements.forEach(function(el) {
        const key = el.getAttribute('data-i18n');
        if (t[key]) {
            el.textContent = t[key];
        }
    });
    
    // Update placeholders
    const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
    placeholderElements.forEach(function(el) {
        const key = el.getAttribute('data-i18n-placeholder');
        if (t[key]) {
            el.placeholder = t[key];
        }
    });
    
    // Update select options
    updateSelectOptions();
}

// ============================================
// Update select option translations
// ============================================
function updateSelectOptions() {
    const t = translations[currentLanguage];
    
    // Update profession filter options
    const professionFilter = document.getElementById('professionFilter');
    if (professionFilter) {
        const professionOptions = professionFilter.options;
        if (professionOptions[0]) professionOptions[0].text = t.allProfessions;
        if (professionOptions[1]) professionOptions[1].text = t.plumber;
        if (professionOptions[2]) professionOptions[2].text = t.electrician;
        if (professionOptions[3]) professionOptions[3].text = t.carpenter;
    }
    
    // Update service type options
    const serviceType = document.getElementById('serviceType');
    if (serviceType) {
        const serviceOptions = serviceType.options;
        if (serviceOptions[0]) serviceOptions[0].text = t.selectProfession;
        if (serviceOptions[1]) serviceOptions[1].text = t.plumber;
        if (serviceOptions[2]) serviceOptions[2].text = t.electrician;
                if (serviceOptions[3]) serviceOptions[3].text = t.carpenter;
    }
}

// ============================================
// Load workers from API
// ============================================
async function loadWorkers() {
    try {
        const response = await fetch('/api/workers');
        workersData = await response.json();
        renderWorkers(workersData);
    } catch (error) {
        console.error('Error loading workers:', error);
        showToast('Error loading workers', true);
    }
}

// ============================================
// Render workers to the grid
// ============================================
function renderWorkers(workers) {
    const grid = document.getElementById('workersGrid');
    const noWorkers = document.getElementById('noWorkers');
    
    if (!grid) return;
    
    if (workers.length === 0) {
        grid.innerHTML = '';
        if (noWorkers) {
            noWorkers.style.display = 'block';
        }
        return;
    }
    
    if (noWorkers) {
        noWorkers.style.display = 'none';
    }
    
    grid.innerHTML = workers.map(function(worker) {
        return createWorkerCard(worker);
    }).join('');
}

// ============================================
// Create worker card HTML
// ============================================
function createWorkerCard(worker) {
    const t = translations[currentLanguage];
    const professionKey = worker.profession;
    const professionLabel = t[professionKey] || worker.profession;
    const statusLabel = worker.available ? t.available : t.notAvailable;
    const statusClass = worker.available ? 'status-available' : 'status-unavailable';
    const avatarInitial = worker.name.charAt(0).toUpperCase();
    const professionIcon = getProfessionIcon(worker.profession);
    
    return '\
        <div class="worker-card">\
            <div class="worker-header">\
                <div class="worker-avatar">' + avatarInitial + '</div>\
                <div class="worker-info">\
                    <h3>' + worker.name + '</h3>\
                    <span class="profession">' + professionIcon + ' ' + professionLabel + '</span>\
                </div>\
            </div>\
            <div class="worker-details">\
                <div class="worker-detail">\
                    <span>📍</span>\
                    <span>' + worker.location + '</span>\
                </div>\
                <div class="worker-detail">\
                    <span>📞</span>\
                    <span>' + worker.phone + '</span>\
                </div>\
                <div class="worker-detail">\
                    <span>⭐</span>\
                    <span>' + worker.experience + ' ' + t.experience + '</span>\
                </div>\
                <div class="worker-detail">\
                    <span>🗣️</span>\
                    <span>' + getLanguageName(worker.language) + '</span>\
                </div>\
            </div>\
            <div class="worker-footer">\
                <div class="worker-rate">\
                    $' + worker.hourly_rate + ' <span>' + t.perHour + '</span>\
                </div>\
                <span class="status-badge ' + statusClass + '">' + statusLabel + '</span>\
            </div>\
            <button class="btn btn-primary" style="width: 100%; margin-top: 15px;" \
                    onclick="contactWorker(\'' + worker.phone + '\')">\
                ' + t.contactButton + '\
            </button>\
        </div>';
}

// ============================================
// Get profession icon
// ============================================
function getProfessionIcon(profession) {
    var icons = {
        plumber: '🔧',
        electrician: '⚡',
        carpenter: '🪚'
    };
    return icons[profession] || '👷';
}

// ============================================
// Get language name
// ============================================
function getLanguageName(lang) {
    var names = {
        en: 'English',
        es: 'Español',
        hi: 'हिंदी',
        ar: 'العربية',
        zh: '中文',
        pt: 'Português'
    };
    return names[lang] || lang;
}

// ============================================
// Apply filters
// ============================================
function applyFilters() {
    var profession = document.getElementById('professionFilter').value;
    var location = document.getElementById('locationFilter').value;
    var language = document.getElementById('languageFilter').value;
    
    var filtered = workersData;
    
    if (profession) {
        filtered = filtered.filter(function(w) {
            return w.profession === profession;
        });
    }
    if (location) {
        filtered = filtered.filter(function(w) {
            return w.location === location;
        });
    }
    if (language) {
        filtered = filtered.filter(function(w) {
            return w.language === language;
        });
    }
    
    renderWorkers(filtered);
}

// ============================================
// Contact worker
// ============================================
function contactWorker(phone) {
    window.open('tel:' + phone, '_blank');
}

// ============================================
// Load statistics
// ============================================
async function loadStats() {
    try {
        var response = await fetch('/api/stats');
        var stats = await response.json();
        
        animateNumber('totalWorkers', stats.totalWorkers);
        animateNumber('totalJobs', stats.totalJobs);
        animateNumber('pendingJobs', stats.pendingJobs);
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// ============================================
// Animate number counting
// ============================================
function animateNumber(elementId, target) {
    var element = document.getElementById(elementId);
    if (!element) return;
    
    var current = 0;
    var increment = target / 30;
    
    var timer = setInterval(function() {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 30);
}

// ============================================
// Submit job form
// ============================================
async function submitJob(e) {
    e.preventDefault();
    
    var jobData = {
        customer_name: document.getElementById('customerName').value,
        customer_phone: document.getElementById('customerPhone').value,
        service_type: document.getElementById('serviceType').value,
        description: document.getElementById('description').value,
        location: document.getElementById('jobLocation').value,
        budget: document.getElementById('budget').value
    };
    
    try {
        var response = await fetch('/api/jobs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(jobData)
        });
        
        if (response.ok) {
            var t = translations[currentLanguage];
            showToast(t.jobSuccess);
            document.getElementById('jobForm').reset();
            loadStats(); // Refresh stats
        } else {
            throw new Error('Failed to submit job');
        }
    } catch (error) {
        console.error('Error submitting job:', error);
        
    }
}