let currentLang = 'en';
    try {
      const qp = new URLSearchParams(location.search).get('lang');
      const stored = localStorage.getItem('hermes-language');
      currentLang = ['en','tr'].includes(qp) ? qp : (stored || ((navigator.language || '').toLowerCase().startsWith('tr') ? 'tr' : 'en'));
    } catch (_) {}
    const translations = {
      en: { heroCta: "Tell me about your project", aboutLabel: "About me", aboutHi: "Hi, I’m Yağız.", aboutP1: "I’m a senior software engineer and the founder of Hermes Software Group, Foundry LLC and Meridian Corp. I design and build the systems businesses actually run on: platforms, integrations and automation.", aboutP2: "My work has reached 10K+ customers across 7 markets. I work directly with the people I build for, from the first conversation to a system running in production.", ctaTitle: "Have a project in mind?", ctaSub: "Write to me. We’ll start from your goal, then I’ll outline the right approach.", voicesLabel: "Kind words", voicesTitle: "What clients say", partnersLabel: "Trusted by", partnersTitle: "Trusted partners", careCta: "Discuss Care", bockTalk: "Talk to Yağız on WhatsApp", bockMail: "Email instead", bockHandoffLabel: "Need a real human?", saveContact: "Save contact", workLabel: "Proof", workTitle: "Selected work", fieldKicker: "THE HERMES ECOSYSTEM / 04", fieldLead: "Operations, in the field.", fieldCta: "OPEN FIELD", chipPlatforms: "PLATFORMS", chipProducts: "PRODUCTS", chipAiWorkflows: "AI WORKFLOWS", chipIntegrations: "INTEGRATIONS", chipInfrastructure: "INFRASTRUCTURE", chipReliability: "RELIABILITY", chipFounders: "FOUNDERS", chipVentures: "VENTURES", chipField: "FIELD", chipLegal: "LEGAL", viewDetails: 'VIEW DETAILS', bockLaunch: 'Ask The Bock', bockSubtitle: 'A tiny, questionably qualified Hermes ecosystem intelligence unit.', bockPlaceholder: 'Ask something mildly important…', bockSubmit: 'SEND IT', bockGreeting: 'The Bock is online. Ask a question. Regret is optional.', bockNote: 'SHORT QUESTIONS. STRANGE ANSWERS. NO LEGAL ADVICE.', easterKicker: 'HERMES INTERNAL / 001', easterTitle: 'SYSTEM\nONLINE.', easterText: 'You found the quiet layer. Good systems leave room for curiosity.', easterReadout1: 'INTENT', easterReadout2: 'CRAFT', easterReadout3: 'CARE', engagementTitle: 'How We Work', engagementStep1Label: 'DISCOVER', engagementStep1Title: 'Understand the real problem', engagementStep1Text: 'We clarify the business goal, constraints, and the outcome that matters.', engagementStep2Label: 'DESIGN', engagementStep2Title: 'Choose the right system', engagementStep2Text: 'We shape the architecture, scope, and delivery path before building.', engagementStep3Label: 'BUILD', engagementStep3Title: 'Ship useful increments', engagementStep3Text: 'We prioritize working software, clear milestones, and visible progress.', quickSoftware: 'I NEED A SOFTWARE SYSTEM', quickAutomation: 'I WANT TO DISCUSS AUTOMATION', quickSupport: 'I NEED BUSINESS / DIGITAL SUPPORT', clientPortal: 'CUSTOMER', availabilityLabel: 'WORKING MODEL', availabilityText: 'Typical response within 1 business day. Available for selected projects, partnerships, and long-term operations.', fieldStatus: 'ACTIVE PRODUCT', careStatus: 'ACTIVE SERVICE', constructionStatus: 'PRODUCT ECOSYSTEM', legalStatus: 'PRODUCT ECOSYSTEM', servicesMatrixTitle: 'What We Build', servicesMatrixIntro: 'Choose a direction to see how the group turns software, automation, and operations into practical systems.', serviceFilterAll: 'ALL', serviceFilterBuild: 'BUILD', serviceFilterAutomate: 'AUTOMATE', serviceFilterOperate: 'OPERATE', serviceFilterScale: 'SCALE', serviceSoftwareTitle: 'Software', serviceSoftwareDesc: 'Web platforms, mobile products, enterprise systems, and digital experiences.', serviceAutomationTitle: 'Automation', serviceAutomationDesc: 'AI workflows, integrations, intelligent process design, and operational automation.', serviceOperationsTitle: 'Operations', serviceOperationsDesc: 'Infrastructure, maintenance, reliability, and systems that keep businesses moving.', serviceBusinessTitle: 'Digital Business', serviceBusinessDesc: 'Company formation, business management, and digital software solutions through Foundry.', serviceProductsTitle: 'Specialized Products', serviceProductsDesc: 'Construction, legal technology, field operations, and focused products for real-world work.', mobileContact: 'CONTACT', mobileWhatsapp: 'WHATSAPP', mobileEmail: 'EMAIL', role: 'Senior Software Engineer & Founder', heroDesc: "I build the software behind growing businesses: scalable systems, automation and digital products. Tell me what you need, and I’ll tell you how I’d build it.", whatsapp: 'WhatsApp', email: 'Email', aboutTitle: 'Vision & Approach', aboutText1: 'We do not build software merely to make it run; we build it because it has a purpose.', aboutText2: 'We simplify complex problems, establish the right architecture, and design systems to stand strong not only today, but tomorrow as well.', aboutText5: 'Good engineering remains.', careKicker: 'THE HERMES ECOSYSTEM / 05', careIntro: 'Continuous maintenance and development to keep systems not only running, but secure, current, performant, and sustainable.', careText1: 'Hermes Care provides continuous maintenance, support, and development for businesses’ existing software, websites, mobile applications, and digital infrastructure.', careText2: 'The system does not have to be developed by Hermes. Existing systems can be analysed and supported through technical issue resolution, bug fixes, security and performance improvements, server and infrastructure management, updates, integrations, small enhancements, and technical consulting.', careText3: 'The goal is not simply to keep software running; it is to make it secure, current, performant, and sustainable.', careText4: 'Large-scale new features, rewrites, or comprehensive projects are planned and priced separately within the Hermes Care scope.', constructionKicker: 'THE HERMES ECOSYSTEM / 06', constructionLead: 'A digital command center for construction teams, bringing projects, people, materials, and costs together in one place.', constructionTag1: 'PROJECT CONTROL', constructionTag2: 'FIELD OPERATIONS', constructionTag3: 'COST VISIBILITY', constructionText1: 'Hermes Construction is a digital construction-site management platform designed to bring project planning, team coordination, material tracking, and cost management into a single operational layer.', constructionText2: 'It helps teams replace fragmented spreadsheets, messages, and disconnected workflows with a clearer view of what is happening on site, what is changing, and what needs attention next.', constructionText3: 'The result is better coordination, earlier visibility into risk, and a more accountable path from plan to delivery.', constructionCta: 'Discuss Construction', legalKicker: 'THE HERMES ECOSYSTEM / 07', legalLead: 'A legal technology platform powered by Themis AI, designed to help legal professionals work with greater speed, clarity, and confidence.', legalText1: 'Hermes Legal brings legal research, case-file analysis, legislation and case-law review, document preparation, and contract management into a focused legal technology workflow.', legalText2: 'Powered by the Themis AI model family, it is designed to help legal teams move from scattered information to structured insight while keeping professional judgment at the center of every decision.', legalText3: 'The goal is not to replace legal expertise; it is to give it better tools, more context, and more time for the work that matters.', legalCta: 'Discuss Legal', visionKicker: 'THE HERMES ECOSYSTEM / 08', visionStatus: 'PRODUCT ECOSYSTEM', visionLead: 'An AI-powered virtual try-on platform that lets e-commerce customers experience clothing on their own photos before they buy.', visionTag1: 'VIRTUAL TRY-ON', visionTag2: 'AI IMAGE GENERATION', visionTag3: 'E-COMMERCE INTEGRATION', visionText1: 'Hermes Vision is a next-generation virtual try-on infrastructure for fashion brands, clothing retailers, and e-commerce businesses. Customers upload their own photos and see selected products on themselves.', visionText2: 'With a customizable Virtual Try-On Widget, businesses can integrate the experience directly into their product pages. A centralized management layer helps teams track usage, credits, subscriptions, and AI operations.', visionText3: 'The goal is to reduce the distance between product and customer online, making the buying experience more interactive and personal.', visionText4: 'The result is an integrable, scalable, centrally managed AI experience platform built for e-commerce.', visionCta: 'Explore Vision', companiesTitle: 'Companies', companiesFounderLead: 'Founded and built by', companiesFounderTail: '— a founder-led group of companies building software, automation, and operational systems for the real world.', companiesStatCustomers: 'CUSTOMERS WORLDWIDE', companiesStatCompanies: 'COMPANIES FOUNDED', companiesStatMarkets: 'MARKETS REACHED', companyHermesRole: 'PARENT GROUP', companyHermesStatus: 'ACTIVE GROUP', companyHermesDetail: 'The parent group coordinating software, AI, automation, enterprise platforms, and digital products across its operating companies.', companyHermesTag1: 'GROUP STRATEGY', companyHermesTag2: 'SOFTWARE & AI', companyHermesTag3: 'OPERATING SYSTEMS', companyFoundryRole: 'GROUP JOINT VENTURE / HERMES SOFTWARE GROUP × CLEMTA', companyFoundryStatus: 'OPERATING JOINT VENTURE', companyFoundryDetail: 'Founded through the Hermes Software Group × Clemta partnership, combining company formation, business management, and digital software solutions.', companyFoundryTag1: 'COMPANY FORMATION', companyFoundryTag2: 'BUSINESS MANAGEMENT', companyFoundryTag3: 'DIGITAL SOLUTIONS', companyMeridianRole: 'GROUP OPERATING COMPANY / INTEGRATED SYSTEMS', companyMeridianStatus: 'OPERATING COMPANY', companyMeridianDetail: 'An operating company within Hermes Software Group, focused on intelligent automation and integrated systems.', companyMeridianTag1: 'INTELLIGENT AUTOMATION', companyMeridianTag2: 'INTEGRATED SYSTEMS', companyMeridianTag3: 'OPERATIONAL INFRASTRUCTURE', linksTitle: 'Connect', portfolio: 'Portfolio', contact: 'Contact', servicesTitle: 'Services', footer: '© 2026 Yağız Berk Önay & Hermes Software Group. All rights reserved.', privacyLink: 'Privacy Policy', termsLink: 'Terms of Use', surpriseMe: 'Surprise Me', surpriseTitle: 'A tiny surprise.', surpriseHint: 'Tap the cat to give it some attention.' },
      tr: { heroCta: "Projeni anlat", aboutLabel: "Hakkımda", aboutHi: "Merhaba, ben Yağız.", aboutP1: "Kıdemli yazılım mühendisiyim; Hermes Software Group, Foundry LLC ve Meridian Corp.’un kurucusuyum. İşletmelerin gerçekten üzerinde çalıştığı sistemleri tasarlıyor ve kuruyorum: platformlar, entegrasyonlar ve otomasyon.", aboutP2: "Çalışmalarım 7 pazarda 10K+ müşteriye ulaştı. İlk görüşmeden canlıda çalışan sisteme kadar, kurduğum işin sahibiyle doğrudan çalışırım.", ctaTitle: "Aklında bir proje mi var?", ctaSub: "Bana yaz. Hedefinden başlayalım, sonra doğru yaklaşımı birlikte çıkaralım.", voicesLabel: "Yorumlar", voicesTitle: "Müşteriler ne diyor", partnersLabel: "Birlikte çalıştıklarımız", partnersTitle: "Güvenilir ortaklar", careCta: "Care Hakkında Konuş", bockTalk: "Yağız’la WhatsApp’ta konuş", bockMail: "E-posta gönder", bockHandoffLabel: "Gerçek bir insan mı lazım?", saveContact: "Kişiyi kaydet", workLabel: "Referanslar", workTitle: "Seçilmiş işler", fieldKicker: "HERMES EKOSİSTEMİ / 04", fieldLead: "Operasyonlar, sahada.", fieldCta: "FIELD’I AÇ", chipPlatforms: "PLATFORMLAR", chipProducts: "ÜRÜNLER", chipAiWorkflows: "YZ İŞ AKIŞLARI", chipIntegrations: "ENTEGRASYONLAR", chipInfrastructure: "ALTYAPI", chipReliability: "GÜVENİLİRLİK", chipFounders: "KURUCULAR", chipVentures: "GİRİŞİMLER", chipField: "SAHA", chipLegal: "HUKUK", viewDetails: 'DETAYLARI GÖR', bockLaunch: 'The Bock’a Sor', bockSubtitle: 'Hermes ekosisteminin küçük, yeterliliği tartışmalı istihbarat birimi.', bockPlaceholder: 'Mütevazı derecede önemli bir şey sor…', bockSubmit: 'GÖNDER', bockGreeting: 'The Bock çevrimiçi. Bir soru sor. Pişmanlık opsiyonel.', bockNote: 'KISA SORULAR. TUHAF CEVAPLAR. HUKUKİ TAVSİYE YOK.', easterKicker: 'HERMES INTERNAL / 001', easterTitle: 'SİSTEM\nÇEVRİMİÇİ.', easterText: 'Sessiz katmanı buldun. İyi sistemler meraka da yer bırakır.', easterReadout1: 'NİYET', easterReadout2: 'USTALIK', easterReadout3: 'ÖZEN', engagementTitle: 'Nasıl Çalışıyoruz?', engagementStep1Label: 'KEŞFET', engagementStep1Title: 'Gerçek problemi anlayın', engagementStep1Text: 'İş hedefini, kısıtları ve gerçekten önemli olan sonucu netleştiriyoruz.', engagementStep2Label: 'TASARLA', engagementStep2Title: 'Doğru sistemi seçin', engagementStep2Text: 'İnşaata başlamadan önce mimariyi, kapsamı ve teslim yolunu şekillendiriyoruz.', engagementStep3Label: 'İNŞA ET', engagementStep3Title: 'İşe yarayan parçaları yayınlayın', engagementStep3Text: 'Çalışan yazılımı, net kilometre taşlarını ve görünür ilerlemeyi önceliklendiriyoruz.', quickSoftware: 'YAZILIM SİSTEMİ İSTİYORUM', quickAutomation: 'OTOMASYON KONUŞMAK İSTİYORUM', quickSupport: 'İŞ / DİJİTAL DESTEK İSTİYORUM', clientPortal: 'MÜŞTERİ', availabilityLabel: 'ÇALIŞMA MODELİ', availabilityText: 'Ortalama yanıt süresi 1 iş günüdür. Seçili projeler, ortaklıklar ve uzun dönemli operasyonlar için iletişime açığız.', fieldStatus: 'AKTİF ÜRÜN', careStatus: 'AKTİF HİZMET', constructionStatus: 'ÜRÜN EKOSİSTEMİ', legalStatus: 'ÜRÜN EKOSİSTEMİ', servicesMatrixTitle: 'Ne İnşa Ediyoruz?', servicesMatrixIntro: 'Bir yön seçin; grubun yazılımı, otomasyonu ve operasyonu pratik sistemlere nasıl dönüştürdüğünü görün.', serviceFilterAll: 'TÜMÜ', serviceFilterBuild: 'İNŞA ET', serviceFilterAutomate: 'OTOMATİKLEŞTİR', serviceFilterOperate: 'İŞLET', serviceFilterScale: 'ÖLÇEKLE', serviceSoftwareTitle: 'Yazılım', serviceSoftwareDesc: 'Web platformları, mobil ürünler, kurumsal sistemler ve dijital deneyimler.', serviceAutomationTitle: 'Otomasyon', serviceAutomationDesc: 'Yapay zekâ iş akışları, entegrasyonlar, akıllı süreç tasarımı ve operasyonel otomasyon.', serviceOperationsTitle: 'Operasyon', serviceOperationsDesc: 'İşletmeleri ayakta tutan altyapı, bakım, güvenilirlik ve sistemler.', serviceBusinessTitle: 'Dijital İş', serviceBusinessDesc: 'Foundry üzerinden şirket kuruluşu, iş yönetimi ve dijital yazılım çözümleri.', serviceProductsTitle: 'Uzman Ürünler', serviceProductsDesc: 'Gerçek dünya işleri için inşaat, hukuk teknolojileri, saha operasyonları ve odaklı ürünler.', mobileContact: 'İLETİŞİM', mobileWhatsapp: 'WHATSAPP', mobileEmail: 'E-POSTA', role: 'Kıdemli Yazılım Mühendisi & Kurucu', heroDesc: "Büyüyen işletmelerin arkasındaki yazılımı kuruyorum: ölçeklenebilir sistemler, otomasyon ve dijital ürünler. İhtiyacını anlat, nasıl kuracağımı söyleyeyim.", whatsapp: 'WhatsApp', email: 'E-posta', aboutTitle: 'Vizyon & Yaklaşım', aboutText1: 'Yazılımı sadece çalıştırmak için değil, bir amacı olduğu için inşa ediyoruz.', aboutText2: 'Karmaşık problemleri sadeleştiriyor, doğru mimariyi kuruyor ve sistemlerin yalnızca bugün değil, yarın da ayakta kalmasını tasarlıyoruz.', aboutText5: 'İyi mühendislik kalır.', careKicker: 'HERMES EKOSİSTEMİ / 05', careIntro: 'Sistemlerin yalnızca çalışır değil; güvenli, güncel, performanslı ve sürdürülebilir kalması için sürekli bakım ve geliştirme.', careText1: 'Hermes Care, işletmelerin mevcut yazılım, web sitesi, mobil uygulama ve dijital altyapılarının sürekli bakım, destek ve geliştirme hizmetidir.', careText2: 'Sistem Hermes tarafından geliştirilmiş olmak zorunda değildir. Mevcut sistemler analiz edilir; teknik sorunların çözülmesi, bug/hata giderme, güvenlik ve performans iyileştirmeleri, sunucu ve altyapı yönetimi, güncelleme, entegrasyon, küçük geliştirmeler ve teknik danışmanlık sağlanabilir.', careText3: 'Amaç, işletmelerin yazılımlarını yalnızca çalışır durumda tutmak değil; güvenli, güncel, performanslı ve sürdürülebilir hale getirmektir.', careText4: 'Büyük ölçekli yeni özellikler, yeniden yazımlar veya kapsamlı projeler Hermes Care kapsamında ayrıca planlanıp fiyatlandırılır.', constructionKicker: 'HERMES EKOSİSTEMİ / 06', constructionLead: 'Projeleri, ekipleri, malzemeleri ve maliyetleri tek bir platformda buluşturan dijital şantiye yönetim merkezi.', constructionTag1: 'PROJE KONTROLÜ', constructionTag2: 'SAHA OPERASYONLARI', constructionTag3: 'MALİYET GÖRÜNÜRLÜĞÜ', constructionText1: 'Hermes Construction; proje planlama, ekip koordinasyonu, malzeme takibi ve maliyet yönetimini tek bir operasyon katmanında birleştiren dijital şantiye yönetim platformudur.', constructionText2: 'Dağınık tabloların, mesajların ve kopuk iş akışlarının yerine; sahada ne olduğunu, neyin değiştiğini ve sırada neye odaklanılması gerektiğini daha net gösteren bir çalışma düzeni sunar.', constructionText3: 'Sonuç; daha iyi koordinasyon, riskleri daha erken görme ve plandan teslimata kadar daha hesap verebilir bir süreçtir.', constructionCta: 'Construction’ı İncele', legalKicker: 'HERMES EKOSİSTEMİ / 07', legalLead: 'Hukuk profesyonellerinin daha hızlı, daha net ve daha güvenli çalışmasına yardımcı olmak için Themis AI ile güçlendirilmiş hukuk teknolojileri platformu.', legalText1: 'Hermes Legal; hukuki araştırma, dava dosyası analizi, mevzuat ve içtihat inceleme, belge hazırlama ve sözleşme yönetimini odaklı bir hukuk teknolojileri iş akışında bir araya getirir.', legalText2: 'Themis yapay zekâ model ailesiyle güçlendirilen platform, profesyonel muhakemeyi her kararın merkezinde tutarken dağınık bilgileri yapılandırılmış içgörülere dönüştürmeye yardımcı olur.', legalText3: 'Amaç, hukuk uzmanlığının yerini almak değil; hukukçulara daha iyi araçlar, daha fazla bağlam ve önemli işlere daha fazla zaman kazandırmaktır.', legalCta: 'Legal’i İncele', visionKicker: 'HERMES EKOSİSTEMİ / 08', visionStatus: 'ÜRÜN EKOSİSTEMİ', visionLead: 'E-ticaret markalarının müşterilerine kıyafetleri satın almadan önce kendi fotoğrafları üzerinde deneyimleme imkânı sunan yapay zekâ destekli sanal giyinme platformu.', visionTag1: 'SANAL DENEME', visionTag2: 'AI GÖRSEL ÜRETİMİ', visionTag3: 'E-TİCARET ENTEGRASYONU', visionText1: 'Hermes Vision; moda markaları, giyim mağazaları ve e-ticaret işletmeleri için geliştirilen yeni nesil bir virtual try-on altyapısıdır. Müşterilerin kendi fotoğraflarını yükleyerek seçtikleri ürünleri üzerlerinde görmelerini sağlar.', visionText2: 'Özelleştirilebilir Virtual Try-On Widget sayesinde işletmeler, sanal deneme deneyimini doğrudan kendi ürün sayfalarına entegre edebilir. Merkezi yönetim altyapısı üzerinden kullanım, kredi, abonelik ve yapay zekâ operasyonları takip edilebilir.', visionText3: 'Amaç; çevrimiçi alışverişte ürün ile müşteri arasındaki mesafeyi azaltmak, satın alma deneyimini daha etkileşimli ve kişiselleştirilmiş hâle getirmektir.', visionText4: 'Sonuç; e-ticaret için entegre edilebilir, ölçeklenebilir ve merkezi olarak yönetilebilir bir yapay zekâ deneyim platformudur.', visionCta: "VISION'I İNCELE", companiesTitle: 'Şirketler', companiesFounderLead: 'Kurucusu ve geliştiricisi', companiesFounderTail: '— gerçek dünya için yazılım, otomasyon ve operasyonel sistemler geliştiren kurucu liderliğindeki şirketler grubu.', companiesStatCustomers: 'DÜNYA ÇAPINDA MÜŞTERİ', companiesStatCompanies: 'KURULAN ŞİRKET', companiesStatMarkets: 'ULAŞILAN PAZAR', companyHermesRole: 'ANA GRUP', companyHermesStatus: 'AKTİF GRUP', companyHermesDetail: 'Bağlı şirketleri üzerinden yazılım, yapay zekâ, otomasyon, kurumsal platformlar ve dijital ürünleri koordine eden ana grup.', companyHermesTag1: 'GRUP STRATEJİSİ', companyHermesTag2: 'YAZILIM & YAPAY ZEKÂ', companyHermesTag3: 'OPERASYON SİSTEMLERİ', companyFoundryRole: 'GRUP ORTAK GİRİŞİMİ / HERMES SOFTWARE GROUP × CLEMTA', companyFoundryStatus: 'FAAL ORTAK GİRİŞİM', companyFoundryDetail: 'Hermes Software Group × Clemta ortaklığıyla kurulan; şirket kuruluşu, iş yönetimi ve dijital yazılım çözümleri sunan yapı.', companyFoundryTag1: 'ŞİRKET KURULUŞU', companyFoundryTag2: 'İŞ YÖNETİMİ', companyFoundryTag3: 'DİJİTAL ÇÖZÜMLER', companyMeridianRole: 'GRUP OPERASYON ŞİRKETİ / ENTEGRE SİSTEMLER', companyMeridianStatus: 'OPERASYON ŞİRKETİ', companyMeridianDetail: 'Hermes Software Group bünyesinde akıllı otomasyon ve entegre sistemlere odaklanan operasyon şirketi.', companyMeridianTag1: 'AKILLI OTOMASYON', companyMeridianTag2: 'ENTEGRE SİSTEMLER', companyMeridianTag3: 'OPERASYONEL ALTYAPI', linksTitle: 'Bağlantılar', portfolio: 'Portföy', contact: 'İletişim', servicesTitle: 'Hizmetler', footer: '© 2026 Yağız Berk Önay & Hermes Software Group. Tüm hakları saklıdır.', privacyLink: 'Gizlilik Politikası', termsLink: 'Kullanım Şartları', surpriseMe: 'Sürpriz Yap', surpriseTitle: 'Küçük bir sürpriz.', surpriseHint: 'Kediye dokun ve biraz sevgi ver.' }
    };
    function updateContent() {
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const value = translations[currentLang][el.dataset.i18n];
        if (value) el.textContent = value;
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const value = translations[currentLang][el.dataset.i18nPlaceholder];
        if (value) el.placeholder = value;
      });
      document.documentElement.lang = currentLang;
      renderBockChips(); renderCases(); renderVoices();
      document.getElementById('langLabel').textContent = currentLang === 'en' ? 'TR' : 'EN';
    }
    function toggleLanguage() {
      currentLang = currentLang === 'en' ? 'tr' : 'en';
      try { localStorage.setItem('hermes-language', currentLang); const u = new URL(location.href); u.searchParams.set('lang', currentLang); history.replaceState(null, '', u); } catch (_) {}
      updateContent();
    }
    const bockModal = document.getElementById('bockModal');
    const bockPanel = bockModal.querySelector('.bock-panel');
    const bockLaunch = document.getElementById('bockLaunch');
    const bockClose = document.getElementById('bockClose');
    const bockForm = document.getElementById('bockForm');
    const bockInput = document.getElementById('bockInput');
    const bockSubmit = bockForm.querySelector('.bock-submit');
    const bockResponse = document.getElementById('bockResponse');
    const bockStageLabel = document.getElementById('bockStageLabel');
    const bockFigures = [document.getElementById('bockFigureA'), document.getElementById('bockFigureB')];
    let activeBockFigure = 0;
    const bockHistory = [];
    const bockMoods = {
      idle: { file: 'bock-idle.webp' },
      thinking: { file: 'bock-thinking.webp' },
      working: { file: 'bock-working.webp' },
      suspicious: { file: 'bock-suspicious.webp' },
      laughing: { file: 'bock-laughing.webp' },
      angry: { file: 'bock-angry.webp' },
      confused: { file: 'bock-confused.webp' },
      sleeping: { file: 'bock-sleeping.webp' },
      glitch: { file: 'bock-glitch.webp' },
      celebrating: { file: 'bock-celebrating.webp' }
    };
    const bockMoodLabels = {
      idle: ['SYSTEM / STANDBY', 'SİSTEM / BEKLEMEDE'],
      thinking: ['PROCESS / THINKING', 'İŞLEM / DÜŞÜNÜYOR'],
      working: ['PROCESS / WORKING', 'İŞLEM / ÇALIŞIYOR'],
      suspicious: ['SIGNAL / SUSPICIOUS', 'SİNYAL / ŞÜPHELİ'],
      laughing: ['MOOD / AMUSED', 'MOD / EĞLENİYOR'],
      angry: ['MOOD / IRRITATED', 'MOD / SİNİRLİ'],
      confused: ['SIGNAL / UNCLEAR', 'SİNYAL / BELİRSİZ'],
      sleeping: ['SYSTEM / LOW POWER', 'SİSTEM / DÜŞÜK GÜÇ'],
      glitch: ['SYSTEM / GLITCH', 'SİSTEM / HATA'],
      celebrating: ['SYSTEM / SUCCESS', 'SİSTEM / BAŞARILI']
    };
    let bockTransitionToken = 0;
    let bockMoodTimer;
    let bockRequestStatusTimer;
    function setBockMood(mood, hold = false) {
      if (!bockModal.classList.contains('is-open')) return;
      const selectedMood = bockMoods[mood] ? mood : 'idle';
      const selected = bockMoods[selectedMood];
      const label = bockMoodLabels[selectedMood][currentLang === 'tr' ? 1 : 0];
      bockStageLabel.textContent = label;
      bockStageLabel.parentElement.dataset.mood = selectedMood;
      clearTimeout(bockMoodTimer);
      const currentFigure = bockFigures[activeBockFigure];
      const nextIndex = activeBockFigure === 0 ? 1 : 0;
      const nextFigure = bockFigures[nextIndex];
      if (currentFigure.dataset.mood === selectedMood && currentFigure.classList.contains('is-active')) {
        if (hold) bockMoodTimer = setTimeout(() => setBockMood('idle'), 6500);
        return;
      }
      const token = ++bockTransitionToken;
      let revealed = false;
      const reveal = async () => {
        if (revealed || token !== bockTransitionToken) return;
        revealed = true;
        try { if (typeof nextFigure.decode === 'function') await nextFigure.decode(); } catch (_) {}
        if (token !== bockTransitionToken) return;
        requestAnimationFrame(() => {
          if (token !== bockTransitionToken) return;
          nextFigure.classList.add('is-active');
          currentFigure.classList.remove('is-active');
          currentFigure.setAttribute('aria-hidden', 'true');
          nextFigure.setAttribute('aria-hidden', 'true');
          nextFigure.dataset.mood = selectedMood;
          activeBockFigure = nextIndex;
          const outgoingMood = currentFigure.dataset.mood;
          setTimeout(() => {
            if (!currentFigure.classList.contains('is-active') && currentFigure.dataset.mood === outgoingMood) {
              currentFigure.removeAttribute('src');
              delete currentFigure.dataset.mood;
            }
          }, 420);
        });
      };
      nextFigure.onload = reveal;
      nextFigure.onerror = () => {
        nextFigure.onload = null;
        nextFigure.onerror = null;
        if (selectedMood !== 'idle') setBockMood('idle');
        else bockStageLabel.textContent = currentLang === 'tr' ? 'ANİMASYON YÜKLENEMEDİ' : 'ANIMATION UNAVAILABLE';
      };
      nextFigure.dataset.mood = selectedMood;
      nextFigure.src = `/assets/bock/${selected.file}?v=1`;
      if (nextFigure.complete && nextFigure.naturalWidth > 0) reveal();
      if (hold) bockMoodTimer = setTimeout(() => setBockMood('idle'), 6500);
    }
    function openBock() {
      bockModal.classList.add('is-open');
      bockModal.setAttribute('aria-hidden', 'false');
      bockPanel.focus();
      setTimeout(() => bockInput.focus(), 80);
      setBockMood('idle');
    }
    function closeBock() {
      bockModal.classList.remove('is-open');
      bockModal.setAttribute('aria-hidden', 'true');
      clearTimeout(bockMoodTimer);
      clearTimeout(bockRequestStatusTimer);
      bockTransitionToken += 1;
      setTimeout(() => {
        if (bockModal.classList.contains('is-open')) return;
        bockFigures.forEach(figure => {
          figure.classList.remove('is-active');
          figure.setAttribute('aria-hidden', 'true');
          figure.removeAttribute('src');
          delete figure.dataset.mood;
        });
        activeBockFigure = 0;
        bockFigures[0].classList.add('is-active');
      }, 240);
      bockLaunch.focus();
    }
    bockLaunch.addEventListener('click', openBock);
    bockClose.addEventListener('click', closeBock);
    bockModal.addEventListener('click', event => { if (event.target === bockModal) closeBock(); });
    bockForm.addEventListener('submit', async event => {
      event.preventDefault();
      const question = bockInput.value.trim();
      if (!question || bockSubmit.disabled) return;
      bockSubmit.disabled = true;
      bockHandoff.hidden = true;
      bockResponse.textContent = currentLang === 'tr' ? 'Bock düşünüyor…' : 'The Bock is thinking…';
      bockResponse.setAttribute('aria-busy', 'true');
      setBockMood('thinking');
      clearTimeout(bockRequestStatusTimer);
      bockRequestStatusTimer = setTimeout(() => {
        if (!bockSubmit.disabled) return;
        bockResponse.textContent = currentLang === 'tr' ? 'Bir şeyler hesaplıyor…' : 'Crunching the questionable numbers…';
        setBockMood('working');
      }, 700);
      try {
        const response = await fetch('/api/the-bock', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question, language: currentLang, history: bockHistory.slice(-8) }) });
        const data = await response.json();
        if (!response.ok) throw new Error(data.code || data.error || 'The Bock is unavailable.');
        bockResponse.textContent = data.answer;
        bockHistory.push({ role: 'user', content: question }, { role: 'assistant', content: data.answer });
        if (bockHistory.length > 8) bockHistory.splice(0, bockHistory.length - 8);
        const moodAliases = { happy: 'laughing', fly: 'thinking', sleep: 'sleeping' };
        const responseMood = data.fallback ? 'glitch' : (moodAliases[data.mood] || data.mood || 'idle');
        setBockMood(bockMoods[responseMood] ? responseMood : 'idle', true);
        trackEvent('bock_question'); showBockHandoff(question);
      } catch (error) {
        bockResponse.textContent = error.message === 'provider_auth'
          ? (currentLang === 'tr' ? 'The Bock’un erişim anahtarı geçersiz. Hermes kasası “bunu da mı ben kontrol edeceğim?” diyor.' : 'The Bock’s access key is invalid. Hermes HQ is pretending this is a feature.')
          : error.message === 'provider_quota'
            ? (currentLang === 'tr' ? 'The Bock kota duvarına çarptı. Biraz bekleyin; ego hâlâ sınırsız.' : 'The Bock hit the quota wall. Wait a bit; the ego is still unlimited.')
            : error.message === 'rate_limited'
              ? (currentLang === 'tr' ? 'The Bock beş dakikalık kişilik molasına çıktı. Aynı soruyu on kere sormak sistemi ikna etmiyor.' : 'The Bock is taking a five-minute personality break. Asking the same thing ten times is not persuasion.')
              : error.message === 'context_too_large'
                ? (currentLang === 'tr' ? 'Bu kadar geçmişi cebimde taşıyamam. Kısa sor; romanı yayınevine gönder.' : 'I cannot carry that much context in my pockets. Ask briefly; send the novel to a publisher.')
            : (currentLang === 'tr' ? 'The Bock servis katmanı dramatik davranıyor. Hermes merkezindeki küçük kablo yine çıkmış.' : 'The Bock service layer is being dramatic. Someone unplugged the tiny Hermes cable again.');
        setBockMood(['provider_quota', 'rate_limited'].includes(error.message) ? 'sleeping' : error.message === 'provider_auth' ? 'glitch' : 'confused', true);
        showBockHandoff(question);
      } finally {
        clearTimeout(bockRequestStatusTimer);
        bockResponse.removeAttribute('aria-busy');
        bockSubmit.disabled = false;
      }
    });
    const serviceButtons = [...document.querySelectorAll('[data-service-filter]')];
    const serviceCards = [...document.querySelectorAll('[data-service-tags]')];
    function filterServices(filter) {
      serviceCards.forEach(card => { card.classList.toggle('is-hidden', filter !== 'all' && !card.dataset.serviceTags.split(' ').includes(filter)); });
      serviceButtons.forEach(button => { const active = button.dataset.serviceFilter === filter; button.classList.toggle('is-active', active); button.setAttribute('aria-selected', String(active)); });
    }
    serviceButtons.forEach(button => button.addEventListener('click', () => { filterServices(button.dataset.serviceFilter); trackEvent(`filter_${button.dataset.serviceFilter}`); }));
    document.querySelectorAll('.quick-intent[data-filter]').forEach(link => link.addEventListener('click', () => filterServices(link.dataset.filter)));
    function trackEvent(name) {
      if (typeof window.plausible === 'function') window.plausible(name);
    }
    document.querySelectorAll('[data-track]').forEach(element => element.addEventListener('click', () => trackEvent(element.dataset.track)));
    const metricObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const metric = entry.target;
        metricObserver.unobserve(metric);
        const target = metric.dataset.metricTarget;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { metric.textContent = target; return; }
        const number = parseInt(target, 10);
        const suffix = target.includes('K+') ? 'K+' : '';
        const started = performance.now();
        const animate = now => {
          const progress = Math.min((now - started) / 700, 1);
          const value = Math.round(number * (1 - Math.pow(1 - progress, 3)));
          metric.textContent = suffix ? `${value}${suffix}` : String(value).padStart(2, '0');
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      });
    }, { threshold: .35 });
    document.querySelectorAll('[data-metric-target]').forEach(metric => metricObserver.observe(metric));
    document.querySelectorAll('[data-configurable-company]').forEach(link => link.addEventListener('click', event => event.preventDefault()));
    const legalContent = {
      privacy: {
        en: ['Privacy Policy', '<p>This portal does not intentionally collect personal information. External links, such as WhatsApp, email, social networks, and Hermes products, are governed by the privacy policies of their respective services.</p><p>This page uses Plausible, a cookie-free analytics service, to count visits and button clicks. No advertising trackers are used. Questions you type into The Bock are sent to third-party AI service providers to generate a reply, so please do not include sensitive information.</p>'],
        tr: ['Gizlilik Politikası', '<p>Bu portal bilerek kişisel veri toplamaz. WhatsApp, e-posta, sosyal ağlar ve Hermes ürünleri gibi harici bağlantılar, ilgili servislerin kendi gizlilik politikalarına tabidir.</p><p>Bu sayfada ziyaretleri ve buton tıklamalarını saymak için çerez kullanmayan Plausible analiz servisi kullanılır. Reklam takip sistemi yoktur. The Bock’a yazdığınız sorular yanıt üretilmesi için üçüncü taraf yapay zekâ servislerine iletilir; lütfen hassas bilgi paylaşmayın.</p>']
      },
      terms: {
        en: ['Terms of Use', '<p>This portal is provided for informational and navigation purposes. Content may be updated as the Hermes Software Group ecosystem evolves.</p><p>By following an external link, you acknowledge that the destination is operated under its own terms and policies.</p>'],
        tr: ['Kullanım Şartları', '<p>Bu portal bilgilendirme ve yönlendirme amacıyla sunulmaktadır. Hermes Software Group ekosistemi geliştikçe içerikler güncellenebilir.</p><p>Harici bir bağlantıyı takip ederek ilgili hedef servisin kendi şart ve politikalarının geçerli olduğunu kabul etmiş olursunuz.</p>']
      }
    };
    const modal = document.getElementById('legalModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    const modalPanel = modal.querySelector('.modal');
    let modalReturnFocus = null;
    function openModal(type, opener = null) {
      modalReturnFocus = opener;
      const content = legalContent[type][currentLang];
      modalTitle.textContent = content[0];
      modalContent.innerHTML = content[1];
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      modalPanel.focus();
    }
    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      if (modalReturnFocus) modalReturnFocus.focus();
    }
    document.querySelectorAll('[data-modal]').forEach(button => button.addEventListener('click', () => openModal(button.dataset.modal, button)));
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(); });
    const easterEggModal = document.getElementById('easterEggModal');
    const easterEggPanel = easterEggModal.querySelector('.easter-egg-panel');
    const easterEggClose = document.getElementById('easterEggClose');
    const wordmark = document.querySelector('.wordmark');
    let secretBuffer = '';
    let wordmarkTaps = 0;
    let wordmarkTapTimer;
    function openEasterEgg() {
      easterEggModal.classList.add('is-open');
      easterEggModal.setAttribute('aria-hidden', 'false');
      easterEggPanel.focus();
      trackEvent('easter_egg_open');
    }
    function closeEasterEgg() {
      easterEggModal.classList.remove('is-open');
      easterEggModal.setAttribute('aria-hidden', 'true');
      wordmark.focus();
    }
    function unlockEasterEgg() { secretBuffer = ''; openEasterEgg(); }
    wordmark.addEventListener('click', () => {
      wordmarkTaps += 1;
      clearTimeout(wordmarkTapTimer);
      wordmarkTapTimer = setTimeout(() => { wordmarkTaps = 0; }, 900);
      if (wordmarkTaps >= 5) { wordmarkTaps = 0; unlockEasterEgg(); }
    });
    document.addEventListener('keydown', event => {
      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
      secretBuffer = (secretBuffer + event.key.toUpperCase()).slice(-6);
      if (secretBuffer === 'HERMES') unlockEasterEgg();
    });
    easterEggClose.addEventListener('click', closeEasterEgg);
    easterEggModal.addEventListener('click', event => { if (event.target === easterEggModal) closeEasterEgg(); });
    const surpriseModal = document.getElementById('surpriseModal');
    const surpriseDialog = surpriseModal.querySelector('.surprise-dialog');
    const surpriseTrigger = document.getElementById('surpriseTrigger');
    const surpriseClose = document.getElementById('surpriseClose');
    const mobileCta = document.querySelector('.mobile-cta');
    let lastScrollY = window.scrollY;
    let ctaScrollTimer;
    function updateMobileCta() {
      if (!mobileCta || window.innerWidth > 520 || surpriseModal.classList.contains('is-open')) return;
      const currentScrollY = window.scrollY;
      const scrollingDown = currentScrollY > lastScrollY + 6;
      const nearFooter = window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 180;
      mobileCta.classList.toggle('is-hidden', currentScrollY < 400 || scrollingDown || nearFooter);
      lastScrollY = Math.max(0, currentScrollY);
    }
    window.addEventListener('scroll', () => {
      clearTimeout(ctaScrollTimer);
      ctaScrollTimer = setTimeout(updateMobileCta, 50);
    }, { passive: true });
    const spinningCat = document.getElementById('spinningCat');
    const pettingCat = document.getElementById('pettingCat');
    const catStage = document.getElementById('catStage');
    const pettingCatSource = 'assets/maxwell-cat.gif';
    let pettingTimeout;
    function resetCat() {
      clearTimeout(pettingTimeout);
      spinningCat.src = 'assets/blu-zushi-cat.gif';
      spinningCat.hidden = false;
      pettingCat.hidden = true;
      pettingCat.src = pettingCatSource;
    }
    function showPettingCat() {
      clearTimeout(pettingTimeout);
      spinningCat.hidden = true;
      pettingCat.hidden = false;
      pettingCat.removeAttribute('src');
      requestAnimationFrame(() => { pettingCat.src = pettingCatSource; });
      pettingTimeout = setTimeout(() => {
        pettingCat.hidden = true;
        spinningCat.hidden = false;
      }, 1000);
    }
    function openSurprise() {
      resetCat();
      surpriseModal.classList.add('is-open');
      surpriseModal.setAttribute('aria-hidden', 'false');
      mobileCta.classList.add('is-hidden');
      surpriseDialog.focus();
    }
    function closeSurprise() {
      surpriseModal.classList.remove('is-open');
      surpriseModal.setAttribute('aria-hidden', 'true');
      mobileCta.classList.remove('is-hidden');
      surpriseTrigger.focus();
    }
    surpriseTrigger.addEventListener('click', openSurprise);
    surpriseClose.addEventListener('click', closeSurprise);
    surpriseModal.addEventListener('click', event => {
      if (event.target.closest('.surprise-close')) return;
      showPettingCat();
    });
    catStage.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); showPettingCat(); }
    });
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (surpriseModal.classList.contains('is-open')) closeSurprise();
      else if (easterEggModal.classList.contains('is-open')) closeEasterEgg();
      else if (bockModal.classList.contains('is-open')) closeBock();
      else if (modal.classList.contains('is-open')) closeModal();
    });
    if (window.matchMedia('(max-width: 800px)').matches) {
      document.querySelectorAll('.compact-details').forEach(detail => { detail.open = false; });
    }
    updateContent();
    const topbar = document.querySelector('.topbar');
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      topbar.style.setProperty('--progress', max > 0 ? Math.min(window.scrollY / max, 1) : 0);
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      }), { threshold: 0, rootMargin: '0px 0px -40px 0px' });
      document.querySelectorAll('.content-grid > *').forEach(el => { el.classList.add('reveal'); revealObserver.observe(el); });
    }
  
    function renderBockChips() {
      const box = document.getElementById('bockChips'); if (!box) return;
      const q = currentLang === 'tr'
        ? ['Hermes ne geliştiriyor?', 'Mevcut sistemime destek lazım', 'Hermes Care nasıl çalışır?', 'Bir proje nasıl başlar?']
        : ['What does Hermes build?', 'I need help with an existing system', 'How does Hermes Care work?', 'How does a project start?'];
      box.replaceChildren(...q.map(text => {
        const b = document.createElement('button'); b.type = 'button'; b.className = 'bock-chip'; b.textContent = text;
        b.addEventListener('click', () => { bockInput.value = text; trackEvent('bock_chip'); bockForm.requestSubmit(); });
        return b;
      }));
    }
    function showBockHandoff(question) {
      const intro = currentLang === 'tr' ? 'Merhaba Yağız, The Bock üzerinden yazıyorum: ' : 'Hi Yağız, writing via The Bock: ';
      const text = intro + question;
      document.getElementById('bockWa').href = 'https://wa.me/905442577760?text=' + encodeURIComponent(text);
      document.getElementById('bockMailLink').href = 'mailto:info@yagizberkonay.com.tr?subject=' + encodeURIComponent('Hermes — The Bock') + '&body=' + encodeURIComponent(text);
      document.getElementById('bockHandoff').hidden = false;
    }
    // Real, approved case studies only. The "Selected work" section stays hidden while this list is empty.
    // Example: { title: { en: 'Project', tr: 'Proje' }, sector: { en: 'Construction', tr: 'İnşaat' }, result: { en: 'What changed', tr: 'Ne değişti' }, url: 'https://…' }
    window.HERMES_CASES = window.HERMES_CASES || [];
    window.HERMES_BOOKING_URL = window.HERMES_BOOKING_URL || ''; // e.g. a Cal.com / Calendly link; adds a "Book a call" button
    function renderCases() {
      const section = document.getElementById('work'), grid = document.getElementById('casesGrid'); if (!section || !grid) return;
      const items = window.HERMES_CASES || []; section.hidden = !items.length;
      grid.replaceChildren(...items.map(c => {
        const card = document.createElement(/^https:\/\//.test(c.url || '') ? 'a' : 'div'); card.className = 'case-card';
        if (card.tagName === 'A') { card.href = c.url; card.target = '_blank'; card.rel = 'noopener noreferrer'; }
        [['case-sector mono', c.sector], ['case-title', c.title], ['case-result', c.result]].forEach(([cn, v]) => {
          if (!v) return; const p = document.createElement('p'); p.className = cn; p.textContent = v[currentLang] || v.en || ''; card.appendChild(p);
        }); return card;
      }));
    }
    renderCases();
    if (window.HERMES_BOOKING_URL && /^https:\/\//.test(window.HERMES_BOOKING_URL)) {
      const a = document.createElement('a'); a.className = 'button button-light'; a.href = window.HERMES_BOOKING_URL; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.dataset.track = 'book_call'; a.textContent = currentLang === 'tr' ? 'Görüşme planla' : 'Book a call';
      a.addEventListener('click', () => trackEvent('book_call')); bockLaunch.parentElement.appendChild(a);
    }
    if (typeof window.plausible !== 'function' && !document.querySelector('script[data-domain]')) {
      window.plausible = function () { (window.plausible.q = window.plausible.q || []).push(arguments); };
      const s = document.createElement('script'); s.defer = true; s.dataset.domain = 'linkhub.hermessoftware.space'; s.src = 'https://plausible.io/js/script.js'; document.head.appendChild(s);
    }

    (function motionLayer() {
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const bar = document.createElement('div'); bar.className = 'scroll-bar'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
      let tick = false;
      const setBar = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')'; tick = false; };
      addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(setBar); } }, { passive: true }); setBar();
      const h1 = document.querySelector('.hero h1');
      if (h1 && !calm) {
        const text = h1.textContent.trim(); h1.setAttribute('aria-label', text); h1.textContent = ''; let i = 0;
        text.split(' ').forEach((word, wi, all) => {
          const w = document.createElement('span'); w.className = 'w'; w.setAttribute('aria-hidden', 'true');
          [...word].forEach(c => { const s = document.createElement('span'); s.className = 'ch'; s.style.setProperty('--i', i++); s.textContent = c; w.appendChild(s); });
          h1.appendChild(w); if (wi < all.length - 1) { h1.appendChild(document.createTextNode(' ')); i++; }
        });
      }
      if (h1) h1.classList.add('is-split');
      if (!calm) document.querySelectorAll('.hero-proof strong').forEach(el => {
        const m = el.textContent.trim().match(/^(\d+)(.*)$/); if (!m) return;
        const end = parseInt(m[1], 10), len = m[1].length, tail = m[2], t0 = performance.now() + 1100;
        el.textContent = '0'.repeat(len) + tail;
        const step = now => { const p = Math.min(Math.max((now - t0) / 1200, 0), 1), e = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(end * e)).padStart(len, '0') + tail; if (p < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      });
      const panels = document.querySelectorAll('.panel');
      if ('IntersectionObserver' in window && !calm) {
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
        panels.forEach(p => io.observe(p));
      } else panels.forEach(p => p.classList.add('is-in'));
    })();

    // Logos live in /assets/partners/ (WebP, PNG or SVG). Until a file exists, the brand name shows as a text wordmark.
    window.HERMES_PARTNERS = window.HERMES_PARTNERS || [
      { name: 'Clemta', logo: '/assets/partners/clemta.webp', h: 36 },
      { name: 'Formic', logo: '/assets/partners/formic.webp', h: 58 },
      { name: 'Trendyol', logo: '/assets/partners/trendyol.webp', h: 38 },
      { name: 'Google', logo: '/assets/partners/google.webp', h: 58 },
      { name: 'Kipaş', logo: '/assets/partners/kipas.webp', h: 80 }
    ];
    (function partnerRail() {
      const track = document.getElementById('logoTrack'); if (!track || !window.HERMES_PARTNERS.length) return;
      const makeGroup = hidden => {
        const g = document.createElement('div'); g.className = 'logo-group'; if (hidden) g.setAttribute('aria-hidden', 'true');
        for (let r = 0; r < 2; r++) window.HERMES_PARTNERS.forEach(p => {
          const item = document.createElement('div'); item.className = 'logo-item';
          const img = new Image(); img.alt = hidden ? '' : p.name; img.loading = 'lazy'; img.decoding = 'async'; if (p.h) img.style.height = p.h + 'px'; img.src = p.logo;
          img.addEventListener('error', () => { const w = document.createElement('span'); w.className = 'wordmark'; w.textContent = p.name; img.replaceWith(w); });
          item.appendChild(img); g.appendChild(item);
        }); return g;
      };
      track.append(makeGroup(false), makeGroup(true));
    })();

    // Real client quotes only. The "What clients say" section stays hidden while this list is empty.
    // Example: { quote: { en: '…', tr: '…' }, name: 'Name Surname', role: 'Company' }
    window.HERMES_TESTIMONIALS = window.HERMES_TESTIMONIALS || [
      { quote: { tr: 'Destek konusunda ulaşılabilir olmaları bizim için önemliydi. Karşılaştığımız sorunlara hızlı dönüş aldık. Özellikle satış sonrasındaki ilgilerinden memnun kaldık.', en: 'Being reachable for support mattered to us. We got fast responses to the issues we ran into, and we were especially pleased with their attention after the sale.' }, name: { tr: 'Hermes müşterisi', en: 'Hermes client' }, role: { tr: 'Destek ve satış sonrası', en: 'Support & after-sales' } },
      { quote: { tr: 'Şantiye süreçlerini Excel üzerinden takip etmek giderek zorlaşmıştı. Hermes Construction ile işlerimizi daha düzenli takip etmeye başladık. Özellikle ekip ve saha takibi oldukça işimize yaradı.', en: 'Tracking site processes in Excel had become increasingly hard. With Hermes Construction we started tracking our work in a more organized way. Team and field tracking in particular was very useful to us.' }, name: { tr: 'Hermes müşterisi', en: 'Hermes client' }, role: { tr: 'Hermes Construction', en: 'Hermes Construction' } },
      { quote: { tr: 'Hazır çözümlerin ihtiyaçlarımızı karşılamadığı bir noktada Hermes ile çalışmaya başladık. İhtiyacımıza göre geliştirme yapılması ve teknik yaklaşım bizi memnun etti.', en: 'We started working with Hermes at a point where off-the-shelf solutions did not meet our needs. We were pleased with the development tailored to our requirements and the technical approach.' }, name: { tr: 'Hermes müşterisi', en: 'Hermes client' }, role: { tr: 'Özel proje geliştirme', en: 'Custom development' } },
      { quote: { tr: 'Süreç boyunca sadece verilen işi tamamlamaya değil, ürünün gerçekten işe yaramasına odaklandılar. İletişim, teknik yeterlilik ve teslimat açısından olumlu bir deneyimdi.', en: 'Throughout the process they focused not just on finishing the assigned work but on making the product genuinely useful. It was a positive experience in communication, technical competence and delivery.' }, name: { tr: 'Hermes müşterisi', en: 'Hermes client' }, role: { tr: 'Genel iş ortaklığı', en: 'Business partnership' } }
    ];
    function renderVoices() {
      const sec = document.getElementById('voices'), grid = document.getElementById('voicesGrid'); if (!sec || !grid) return;
      const items = window.HERMES_TESTIMONIALS || []; sec.hidden = !items.length;
      const card = (t, copy) => {
        const c = document.createElement('figure'); c.className = 'case-card';
        const q = document.createElement('blockquote'); q.className = 'case-result'; q.textContent = '“' + (t.quote[currentLang] || t.quote.en || '') + '”';
        const n = document.createElement('figcaption'); n.className = 'case-sector mono'; const loc = v => (v && typeof v === 'object') ? (v[currentLang] || v.en || '') : (v || '');
        n.textContent = [loc(t.name), loc(t.role)].filter(Boolean).join(' · ');
        c.append(q, n); if (copy) c.setAttribute('aria-hidden', 'true'); return c;
      };
      // Second copy makes the loop seamless.
      grid.replaceChildren(...items.map(t => card(t, false)), ...items.map(t => card(t, true)));
      grid.style.setProperty('--duration', items.length * 7 + 's');
    }
    renderVoices();
