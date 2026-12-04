/* Why this exists:
   Provides universal localization for the marketing website across all countries
   and languages in the world. Combines a fast, offline-ready native translation
   dictionary for major global languages with an on-demand Google Translate bridge
   for 110+ additional world languages, plus automatic browser locale detection,
   RTL layout switching, and a searchable Country/Language picker UI.
*/

(function () {
  'use strict';

  const STORAGE_KEY = 'uvsc_site_lang';
  const RTL_LANGS = new Set(['ar', 'he', 'iw', 'fa', 'ur', 'ps', 'sd', 'ug', 'yi', 'ckb', 'dv']);

  /**
   * Comprehensive registry of world languages mapped to their native names,
   * English names, and countries/regions where they are spoken so users can
   * search by either country name or language name.
   */
  const WORLD_LANGUAGES = [
    { code: 'en', native: 'English', name: 'English', countries: 'United States, United Kingdom, Canada, Australia, New Zealand, Ireland, Singapore, India, Global', curated: true },
    { code: 'es', native: 'Español', name: 'Spanish', countries: 'Spain, Mexico, Colombia, Argentina, Peru, Chile, Venezuela, Ecuador, Guatemala, Cuba, Bolivia, Dominican Republic, Honduras, Paraguay, El Salvador, Nicaragua, Costa Rica, Panama, Uruguay', curated: true },
    { code: 'zh-CN', native: '简体中文', name: 'Chinese (Simplified)', countries: 'China, Singapore, Malaysia', curated: true },
    { code: 'zh-TW', native: '繁體中文', name: 'Chinese (Traditional)', countries: 'Taiwan, Hong Kong, Macau', curated: true },
    { code: 'hi', native: 'हिन्दी', name: 'Hindi', countries: 'India, Fiji, Nepal', curated: true },
    { code: 'ar', native: 'العربية', name: 'Arabic', countries: 'Saudi Arabia, Egypt, UAE, Morocco, Algeria, Iraq, Jordan, Lebanon, Kuwait, Qatar, Oman, Bahrain, Tunisia, Syria, Yemen, Sudan, Libya, Palestine', curated: true, rtl: true },
    { code: 'pt', native: 'Português', name: 'Portuguese', countries: 'Brazil, Portugal, Angola, Mozambique, Cape Verde, Guinea-Bissau', curated: true },
    { code: 'bn', native: 'বাংলা', name: 'Bengali', countries: 'Bangladesh, India', curated: true },
    { code: 'ru', native: 'Русский', name: 'Russian', countries: 'Russia, Belarus, Kazakhstan, Kyrgyzstan, Moldova', curated: true },
    { code: 'ja', native: '日本語', name: 'Japanese', countries: 'Japan', curated: true },
    { code: 'fr', native: 'Français', name: 'French', countries: 'France, Canada, Belgium, Switzerland, Senegal, Ivory Coast, Cameroon, DRC, Madagascar, Mali, Niger, Burkina Faso, Haiti, Luxembourg, Monaco', curated: true },
    { code: 'de', native: 'Deutsch', name: 'German', countries: 'Germany, Austria, Switzerland, Liechtenstein, Luxembourg', curated: true },
    { code: 'ko', native: '한국어', name: 'Korean', countries: 'South Korea, North Korea', curated: true },
    { code: 'it', native: 'Italiano', name: 'Italian', countries: 'Italy, Switzerland, San Marino, Vatican City', curated: true },
    { code: 'tr', native: 'Türkçe', name: 'Turkish', countries: 'Turkey, Cyprus', curated: true },
    { code: 'vi', native: 'Tiếng Việt', name: 'Vietnamese', countries: 'Vietnam', curated: true },
    { code: 'id', native: 'Bahasa Indonesia', name: 'Indonesian', countries: 'Indonesia', curated: true },
    { code: 'ur', native: 'اردو', name: 'Urdu', countries: 'Pakistan, India', curated: true, rtl: true },
    { code: 'nl', native: 'Nederlands', name: 'Dutch', countries: 'Netherlands, Belgium, Suriname', curated: true },
    { code: 'pl', native: 'Polski', name: 'Polish', countries: 'Poland', curated: true },
    { code: 'th', native: 'ไทย', name: 'Thai', countries: 'Thailand', curated: true },

    // Additional global languages (supported via on-demand full-page translation)
    { code: 'af', native: 'Afrikaans', name: 'Afrikaans', countries: 'South Africa, Namibia' },
    { code: 'sq', native: 'Shqip', name: 'Albanian', countries: 'Albania, Kosovo, North Macedonia' },
    { code: 'am', native: 'አማርኛ', name: 'Amharic', countries: 'Ethiopia' },
    { code: 'hy', native: 'Հայերեն', name: 'Armenian', countries: 'Armenia' },
    { code: 'as', native: 'অসমীয়া', name: 'Assamese', countries: 'India' },
    { code: 'az', native: 'Azərbaycan', name: 'Azerbaijani', countries: 'Azerbaijan' },
    { code: 'eu', native: 'Euskara', name: 'Basque', countries: 'Spain, France' },
    { code: 'be', native: 'Беларуская', name: 'Belarusian', countries: 'Belarus' },
    { code: 'bs', native: 'Bosanski', name: 'Bosnian', countries: 'Bosnia and Herzegovina' },
    { code: 'bg', native: 'Български', name: 'Bulgarian', countries: 'Bulgaria' },
    { code: 'ca', native: 'Català', name: 'Catalan', countries: 'Spain, Andorra' },
    { code: 'ceb', native: 'Cebuano', name: 'Cebuano', countries: 'Philippines' },
    { code: 'ny', native: 'Chichewa', name: 'Chichewa', countries: 'Malawi, Zambia' },
    { code: 'co', native: 'Corsu', name: 'Corsican', countries: 'France' },
    { code: 'hr', native: 'Hrvatski', name: 'Croatian', countries: 'Croatia, Bosnia and Herzegovina' },
    { code: 'cs', native: 'Čeština', name: 'Czech', countries: 'Czechia, Czech Republic' },
    { code: 'da', native: 'Dansk', name: 'Danish', countries: 'Denmark, Greenland, Faroe Islands' },
    { code: 'dv', native: 'ދިވެހި', name: 'Dhivehi', countries: 'Maldives', rtl: true },
    { code: 'eo', native: 'Esperanto', name: 'Esperanto', countries: 'International' },
    { code: 'et', native: 'Eesti', name: 'Estonian', countries: 'Estonia' },
    { code: 'tl', native: 'Filipino', name: 'Filipino (Tagalog)', countries: 'Philippines' },
    { code: 'fi', native: 'Suomi', name: 'Finnish', countries: 'Finland' },
    { code: 'fy', native: 'Frysk', name: 'Frisian', countries: 'Netherlands' },
    { code: 'gl', native: 'Galego', name: 'Galician', countries: 'Spain' },
    { code: 'ka', native: 'ქართული', name: 'Georgian', countries: 'Georgia' },
    { code: 'el', native: 'Ελληνικά', name: 'Greek', countries: 'Greece, Cyprus' },
    { code: 'gn', native: 'Avañeʼẽ', name: 'Guarani', countries: 'Paraguay' },
    { code: 'gu', native: 'ગુજરાતી', name: 'Gujarati', countries: 'India' },
    { code: 'ht', native: 'Kreyòl Ayisyen', name: 'Haitian Creole', countries: 'Haiti' },
    { code: 'ha', native: 'Hausa', name: 'Hausa', countries: 'Nigeria, Niger, Ghana' },
    { code: 'haw', native: 'ʻŌlelo Hawaiʻi', name: 'Hawaiian', countries: 'United States (Hawaii)' },
    { code: 'iw', native: 'עברית', name: 'Hebrew', countries: 'Israel', rtl: true },
    { code: 'hu', native: 'Magyar', name: 'Hungarian', countries: 'Hungary' },
    { code: 'is', native: 'Íslenska', name: 'Icelandic', countries: 'Iceland' },
    { code: 'ig', native: 'Igbo', name: 'Igbo', countries: 'Nigeria' },
    { code: 'ga', native: 'Gaeilge', name: 'Irish', countries: 'Ireland' },
    { code: 'jw', native: 'Basa Jawa', name: 'Javanese', countries: 'Indonesia' },
    { code: 'kn', native: 'ಕನ್ನಡ', name: 'Kannada', countries: 'India' },
    { code: 'kk', native: 'Қазақ тілі', name: 'Kazakh', countries: 'Kazakhstan' },
    { code: 'km', native: 'ខ្មែរ', name: 'Khmer', countries: 'Cambodia' },
    { code: 'rw', native: 'Ikinyarwanda', name: 'Kinyarwanda', countries: 'Rwanda' },
    { code: 'ku', native: 'Kurdî', name: 'Kurdish', countries: 'Iraq, Turkey, Syria, Iran' },
    { code: 'ky', native: 'Кыргызча', name: 'Kyrgyz', countries: 'Kyrgyzstan' },
    { code: 'lo', native: 'ລາວ', name: 'Lao', countries: 'Laos' },
    { code: 'la', native: 'Latina', name: 'Latin', countries: 'Vatican City' },
    { code: 'lv', native: 'Latviešu', name: 'Latvian', countries: 'Latvia' },
    { code: 'ln', native: 'Lingála', name: 'Lingala', countries: 'DR Congo, Republic of the Congo' },
    { code: 'lt', native: 'Lietuvių', name: 'Lithuanian', countries: 'Lithuania' },
    { code: 'lb', native: 'Lëtzebuergesch', name: 'Luxembourgish', countries: 'Luxembourg' },
    { code: 'mk', native: 'Македонски', name: 'Macedonian', countries: 'North Macedonia' },
    { code: 'mg', native: 'Malagasy', name: 'Malagasy', countries: 'Madagascar' },
    { code: 'ms', native: 'Bahasa Melayu', name: 'Malay', countries: 'Malaysia, Brunei, Singapore' },
    { code: 'ml', native: 'മലയാളം', name: 'Malayalam', countries: 'India' },
    { code: 'mt', native: 'Malti', name: 'Maltese', countries: 'Malta' },
    { code: 'mi', native: 'Te Reo Māori', name: 'Maori', countries: 'New Zealand' },
    { code: 'mr', native: 'मराठी', name: 'Marathi', countries: 'India' },
    { code: 'mn', native: 'Монгол', name: 'Mongolian', countries: 'Mongolia' },
    { code: 'my', native: 'မြန်မာ', name: 'Myanmar (Burmese)', countries: 'Myanmar' },
    { code: 'ne', native: 'नेपाली', name: 'Nepali', countries: 'Nepal, Bhutan' },
    { code: 'no', native: 'Norsk', name: 'Norwegian', countries: 'Norway' },
    { code: 'or', native: 'ଓଡ଼ିଆ', name: 'Odia (Oriya)', countries: 'India' },
    { code: 'om', native: 'Afaan Oromoo', name: 'Oromo', countries: 'Ethiopia, Kenya' },
    { code: 'ps', native: 'پښتو', name: 'Pashto', countries: 'Afghanistan, Pakistan', rtl: true },
    { code: 'fa', native: 'فارسی', name: 'Persian', countries: 'Iran, Afghanistan, Tajikistan', rtl: true },
    { code: 'pa', native: 'ਪੰਜਾਬੀ', name: 'Punjabi', countries: 'India, Pakistan' },
    { code: 'qu', native: 'Runasimi', name: 'Quechua', countries: 'Peru, Bolivia, Ecuador' },
    { code: 'ro', native: 'Română', name: 'Romanian', countries: 'Romania, Moldova' },
    { code: 'sm', native: 'Gagana Sāmoa', name: 'Samoan', countries: 'Samoa' },
    { code: 'gd', native: 'Gàidhlig', name: 'Scots Gaelic', countries: 'United Kingdom (Scotland)' },
    { code: 'sr', native: 'Српски', name: 'Serbian', countries: 'Serbia, Montenegro, Bosnia and Herzegovina' },
    { code: 'st', native: 'Sesotho', name: 'Sesotho', countries: 'Lesotho, South Africa' },
    { code: 'sn', native: 'ChiShona', name: 'Shona', countries: 'Zimbabwe' },
    { code: 'sd', native: 'سنڌي', name: 'Sindhi', countries: 'Pakistan, India', rtl: true },
    { code: 'si', native: 'සිංහල', name: 'Sinhala', countries: 'Sri Lanka' },
    { code: 'sk', native: 'Slovenčina', name: 'Slovak', countries: 'Slovakia' },
    { code: 'sl', native: 'Slovenščina', name: 'Slovenian', countries: 'Slovenia' },
    { code: 'so', native: 'Soomaali', name: 'Somali', countries: 'Somalia, Djibouti, Ethiopia' },
    { code: 'su', native: 'Basa Sunda', name: 'Sundanese', countries: 'Indonesia' },
    { code: 'sw', native: 'Kiswahili', name: 'Swahili', countries: 'Tanzania, Kenya, Uganda, Rwanda, DRC' },
    { code: 'sv', native: 'Svenska', name: 'Swedish', countries: 'Sweden, Finland' },
    { code: 'tg', native: 'Тоҷикӣ', name: 'Tajik', countries: 'Tajikistan' },
    { code: 'ta', native: 'தமிழ்', name: 'Tamil', countries: 'India, Sri Lanka, Singapore' },
    { code: 'tt', native: 'Татарча', name: 'Tatar', countries: 'Russia' },
    { code: 'te', native: 'తెలుగు', name: 'Telugu', countries: 'India' },
    { code: 'ti', native: 'ትግርኛ', name: 'Tigrinya', countries: 'Eritrea, Ethiopia' },
    { code: 'ts', native: 'Xitsonga', name: 'Tsonga', countries: 'South Africa, Mozambique' },
    { code: 'tk', native: 'Türkmençe', name: 'Turkmen', countries: 'Turkmenistan' },
    { code: 'ak', native: 'Twi', name: 'Twi (Akan)', countries: 'Ghana' },
    { code: 'uk', native: 'Українська', name: 'Ukrainian', countries: 'Ukraine' },
    { code: 'ug', native: 'ئۇيغۇرچە', name: 'Uyghur', countries: 'China', rtl: true },
    { code: 'uz', native: 'Oʻzbekcha', name: 'Uzbek', countries: 'Uzbekistan' },
    { code: 'cy', native: 'Cymraeg', name: 'Welsh', countries: 'United Kingdom (Wales)' },
    { code: 'xh', native: 'isiXhosa', name: 'Xhosa', countries: 'South Africa' },
    { code: 'yi', native: 'ייִדיש', name: 'Yiddish', countries: 'International', rtl: true },
    { code: 'yo', native: 'Yorùbá', name: 'Yoruba', countries: 'Nigeria, Benin' },
    { code: 'zu', native: 'isiZulu', name: 'Zulu', countries: 'South Africa' }
  ];

  /**
   * Native curated translations for shared UI, navigation, footer, and key landing copy.
   * Ensures instant offline-ready rendering in major world languages without external API calls.
   */
  const TRANSLATIONS = {
    en: {
      'nav.features': 'Features',
      'nav.howItWorks': 'How It Works',
      'nav.faq': 'FAQ',
      'nav.about': 'About',
      'nav.updates': 'Updates',
      'nav.install': 'Install Extension',
      'hero.title': 'SpeedMint – Video Speed Controller for Chrome & Firefox',
      'hero.lede': 'Control HTML5 video playback speed from 0.25x to 10.0x on any website. Customize keyboard shortcuts, hold X for instant 2x boost, set per-site rules, and track watch time saved offline.',
      'hero.chrome': 'Add to Chrome (Free)',
      'hero.firefox': 'Get Firefox Add-on',
      'hero.stat1': 'Playback Control',
      'hero.stat2Title': '100% Private',
      'hero.stat2': 'No Cloud Storage',
      'hero.stat3Title': 'Universal',
      'hero.stat3': 'All Video Platforms',
      'demo.eyebrow': 'Interactive Demo',
      'demo.title': 'Try Playback Speed Controls Right Here',
      'demo.subtitle': 'Click play on the video below to test how the controls function. Adjust speeds using the presets, the floating speed widget, or your keyboard shortcuts.',
      'demo.panelTitle': 'Sandbox Control Panel',
      'demo.panelDesc': 'Click inside the video to focus, then use these controls:',
      'demo.presetsTitle': 'Quick Speed Presets',
      'demo.normal': '1.0x (Normal)',
      'demo.speedUp': 'Speed Up',
      'demo.slowDown': 'Slow Down',
      'demo.reset': 'Reset (1x)',
      'demo.boost': '2x Boost (Hold)',
      'demo.scroll': 'over video',
      'cta.title': 'Start Controlling Your Video Playback Today',
      'cta.desc': 'Install the lightweight browser extension. Zero configuration required, 100% free, and completely open source.',
      'cta.download': 'Download Chrome Extension',
      'cta.how': 'See How it Works',
      'footer.desc': 'A premium open-source browser extension designed to optimize video learning, lecture speed, and binge-watching on any HTML5 video player.',
      'footer.product': 'Product',
      'footer.changelog': 'Changelog & Updates',
      'footer.resources': 'Resources',
      'footer.faq': 'FAQ Help',
      'footer.contact': 'Contact Us',
      'footer.github': 'GitHub Project',
      'footer.legal': 'Legal',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Terms & Conditions',
      'footer.copyright': '© 2026 Mohammad Danish Ansari. Open source under the MIT License.',
      'lang.modalTitle': 'Select Language / Country',
      'lang.searchPlaceholder': 'Search language or country (e.g. Japan, Arabic, Brazil)...',
      'lang.noResults': 'No matching language or country found.',
      'lang.buttonTitle': 'Change Language'
    },
    es: {
      'nav.features': 'Funciones',
      'nav.howItWorks': 'Cómo funciona',
      'nav.faq': 'Preguntas',
      'nav.about': 'Acerca de',
      'nav.updates': 'Novedades',
      'nav.install': 'Instalar extensión',
      'hero.title': 'Acelera clases, cursos y videos en cualquier lugar',
      'hero.lede': 'Toma el control total de la velocidad de reproducción. Salta de 0.25x a 10.0x, usa atajos personalizados, ajusta con la rueda del ratón y configura reglas por sitio. Totalmente sin conexión y 100% privado.',
      'hero.chrome': 'Añadir a Chrome (Gratis)',
      'hero.firefox': 'Obtener complemento de Firefox',
      'hero.stat1': 'Control de reproducción',
      'hero.stat2Title': '100% Privado',
      'hero.stat2': 'Sin almacenamiento en la nube',
      'hero.stat3Title': 'Universal',
      'hero.stat3': 'Todas las plataformas de video',
      'demo.eyebrow': 'Demo interactiva',
      'demo.title': 'Prueba los gestos de velocidad aquí mismo',
      'demo.subtitle': 'Haz clic en reproducir en el video de abajo para probar los controles. Ajusta la velocidad con los preajustes, el widget flotante o tus atajos de teclado.',
      'demo.panelTitle': 'Panel de control Sandbox',
      'demo.panelDesc': 'Haz clic dentro del video para enfocarlo y usa estos controles:',
      'demo.presetsTitle': 'Preajustes rápidos de velocidad',
      'demo.normal': '1.0x (Normal)',
      'demo.speedUp': 'Acelerar',
      'demo.slowDown': 'Reducir velocidad',
      'demo.reset': 'Restablecer (1x)',
      'demo.boost': 'Impulso 2x',
      'demo.scroll': 'sobre el video',
      'cta.title': 'Empieza a controlar tu reproducción hoy',
      'cta.desc': 'Instala la ligera extensión de navegador. Sin configuración, 100% gratis y de código abierto.',
      'cta.download': 'Descargar extensión para Chrome',
      'cta.how': 'Ver cómo funciona',
      'footer.desc': 'Una extensión de navegador de código abierto diseñada para optimizar el aprendizaje en video y la velocidad de reproducción en cualquier reproductor HTML5.',
      'footer.product': 'Producto',
      'footer.changelog': 'Registro de cambios',
      'footer.resources': 'Recursos',
      'footer.faq': 'Ayuda y FAQ',
      'footer.contact': 'Contáctanos',
      'footer.github': 'Proyecto en GitHub',
      'footer.legal': 'Legal',
      'footer.privacy': 'Política de privacidad',
      'footer.terms': 'Términos y condiciones',
      'footer.copyright': '© 2026 Danish Ansari. Código abierto bajo licencia MIT.',
      'lang.modalTitle': 'Seleccionar idioma / país',
      'lang.searchPlaceholder': 'Buscar idioma o país (ej. España, México, Japón)...',
      'lang.noResults': 'No se encontró ningún idioma o país coincidente.',
      'lang.buttonTitle': 'Cambiar idioma'
    },
    fr: {
      'nav.features': 'Fonctionnalités',
      'nav.howItWorks': 'Fonctionnement',
      'nav.faq': 'FAQ',
      'nav.about': 'À propos',
      'nav.updates': 'Mises à jour',
      'nav.install': 'Installer l’extension',
      'hero.title': 'Accélérez vos cours, formations et vidéos partout',
      'hero.lede': 'Prenez le contrôle absolu de la vitesse de lecture. Passez de 0.25x à 10.0x, utilisez des raccourcis personnalisés, ajustez à la molette et configurez des règles par site. 100% hors ligne et privé.',
      'hero.chrome': 'Ajouter à Chrome (Gratuit)',
      'hero.firefox': 'Obtenir le module Firefox',
      'hero.stat1': 'Contrôle de lecture',
      'hero.stat2Title': '100% Privé',
      'hero.stat2': 'Aucun stockage cloud',
      'hero.stat3Title': 'Universel',
      'hero.stat3': 'Toutes les plateformes vidéo',
      'demo.eyebrow': 'Démo interactive',
      'demo.title': 'Testez les gestes de vitesse ici même',
      'demo.subtitle': 'Lancez la vidéo ci-dessous pour tester les commandes. Ajustez la vitesse via les préréglages, le widget flottant ou vos raccourcis clavier.',
      'demo.panelTitle': 'Panneau de contrôle Sandbox',
      'demo.panelDesc': 'Cliquez sur la vidéo pour la sélectionner, puis utilisez ces commandes :',
      'demo.presetsTitle': 'Préréglages rapides',
      'demo.normal': '1.0x (Normal)',
      'demo.speedUp': 'Accélérer',
      'demo.slowDown': 'Ralentir',
      'demo.reset': 'Réinitialiser (1x)',
      'demo.boost': 'Boost 2x',
      'demo.scroll': 'sur la vidéo',
      'cta.title': 'Maîtrisez votre lecture vidéo dès aujourd’hui',
      'cta.desc': 'Installez cette extension légère. Aucune configuration requise, 100% gratuite et open source.',
      'cta.download': 'Télécharger pour Chrome',
      'cta.how': 'Voir comment ça marche',
      'footer.desc': 'Une extension navigateur open source conçue pour optimiser l’apprentissage vidéo et le visionnage sur tout lecteur HTML5.',
      'footer.product': 'Produit',
      'footer.changelog': 'Journal des modifications',
      'footer.resources': 'Ressources',
      'footer.faq': 'Aide FAQ',
      'footer.contact': 'Nous contacter',
      'footer.github': 'Projet GitHub',
      'footer.legal': 'Mentions légales',
      'footer.privacy': 'Confidentialité',
      'footer.terms': 'Conditions d’utilisation',
      'footer.copyright': '© 2026 Danish Ansari. Open source sous licence MIT.',
      'lang.modalTitle': 'Choisir la langue / le pays',
      'lang.searchPlaceholder': 'Rechercher une langue ou un pays (ex. France, Canada)...',
      'lang.noResults': 'Aucune langue ou pays correspondant.',
      'lang.buttonTitle': 'Changer de langue'
    },
    de: {
      'nav.features': 'Funktionen',
      'nav.howItWorks': 'So funktioniert’s',
      'nav.faq': 'FAQ',
      'nav.about': 'Über uns',
      'nav.updates': 'Updates',
      'nav.install': 'Erweiterung installieren',
      'hero.title': 'Vorlesungen, Kurse und Videos überall beschleunigen',
      'hero.lede': 'Übernimm die volle Kontrolle über die Wiedergabegeschwindigkeit. Von 0.25x bis 10.0x, mit eigenen Tastenkürzeln, Mausrad-Gesten und Regeln pro Website. Komplett offline und 100% privat.',
      'hero.chrome': 'Zu Chrome hinzufügen (Kostenlos)',
      'hero.firefox': 'Firefox-Add-on holen',
      'hero.stat1': 'Wiedergabesteuerung',
      'hero.stat2Title': '100% Privat',
      'hero.stat2': 'Kein Cloud-Speicher',
      'hero.stat3Title': 'Universell',
      'hero.stat3': 'Alle Videoplattformen',
      'demo.eyebrow': 'Interaktive Demo',
      'demo.title': 'Teste die Geschwindigkeitsgesten direkt hier',
      'demo.subtitle': 'Klicke auf Wiedergabe, um die Steuerung zu testen. Passe das Tempo über Presets, das schwebende Widget oder Tastenkürzel an.',
      'demo.panelTitle': 'Sandbox-Bedienfeld',
      'demo.panelDesc': 'Klicke in das Video und nutze diese Befehle:',
      'demo.presetsTitle': 'Schnell-Presets',
      'demo.normal': '1.0x (Normal)',
      'demo.speedUp': 'Schneller',
      'demo.slowDown': 'Langsamer',
      'demo.reset': 'Zurücksetzen (1x)',
      'demo.boost': '2x-Boost',
      'demo.scroll': 'über dem Video',
      'cta.title': 'Steuere deine Videowiedergabe noch heute',
      'cta.desc': 'Installiere die schlanke Browser-Erweiterung. Keine Einrichtung nötig, 100% kostenlos und Open Source.',
      'cta.download': 'Chrome-Erweiterung laden',
      'cta.how': 'So funktioniert’s',
      'footer.desc': 'Eine Open-Source-Browsererweiterung für effizientes Videolernen und Wiedergabe auf jedem HTML5-Videoplayer.',
      'footer.product': 'Produkt',
      'footer.changelog': 'Änderungsprotokoll',
      'footer.resources': 'Ressourcen',
      'footer.faq': 'FAQ & Hilfe',
      'footer.contact': 'Kontakt',
      'footer.github': 'GitHub-Projekt',
      'footer.legal': 'Rechtliches',
      'footer.privacy': 'Datenschutz',
      'footer.terms': 'Nutzungsbedingungen',
      'footer.copyright': '© 2026 Danish Ansari. Open Source unter der MIT-Lizenz.',
      'lang.modalTitle': 'Sprache / Land wählen',
      'lang.searchPlaceholder': 'Sprache oder Land suchen (z. B. Deutschland, Japan)...',
      'lang.noResults': 'Keine passende Sprache oder Land gefunden.',
      'lang.buttonTitle': 'Sprache ändern'
    },
    pt: {
      'nav.features': 'Recursos',
      'nav.howItWorks': 'Como funciona',
      'nav.faq': 'FAQ',
      'nav.about': 'Sobre',
      'nav.updates': 'Atualizações',
      'nav.install': 'Instalar extensão',
      'hero.title': 'Acelere aulas, cursos e vídeos em qualquer lugar',
      'hero.lede': 'Tenha controle total da velocidade de reprodução. Vá de 0.25x a 10.0x, use atalhos personalizados, ajuste com a roda do mouse e configure regras por site. Totalmente offline e 100% privado.',
      'hero.chrome': 'Adicionar ao Chrome (Grátis)',
      'hero.firefox': 'Obter extensão para Firefox',
      'hero.stat1': 'Controle de reprodução',
      'hero.stat2Title': '100% Privado',
      'hero.stat2': 'Sem armazenamento na nuvem',
      'hero.stat3Title': 'Universal',
      'hero.stat3': 'Todas as plataformas de vídeo',
      'demo.eyebrow': 'Demo interativa',
      'demo.title': 'Teste os gestos de velocidade aqui mesmo',
      'demo.subtitle': 'Clique em reproduzir no vídeo abaixo para testar os controles. Ajuste a velocidade usando as predefinições, o widget flutuante ou atalhos do teclado.',
      'demo.panelTitle': 'Painel de controle Sandbox',
      'demo.panelDesc': 'Clique no vídeo para focar e use estes controles:',
      'demo.presetsTitle': 'Predefinições rápidas',
      'demo.normal': '1.0x (Normal)',
      'demo.speedUp': 'Acelerar',
      'demo.slowDown': 'Desacelerar',
      'demo.reset': 'Redefinir (1x)',
      'demo.boost': 'Impulso 2x',
      'demo.scroll': 'sobre o vídeo',
      'cta.title': 'Comece a controlar seus vídeos hoje',
      'cta.desc': 'Instale a extensão leve para navegador. Zero configuração, 100% gratuita e de código aberto.',
      'cta.download': 'Baixar extensão do Chrome',
      'cta.how': 'Veja como funciona',
      'footer.desc': 'Uma extensão de navegador de código aberto projetada para otimizar o aprendizado em vídeo em qualquer player HTML5.',
      'footer.product': 'Produto',
      'footer.changelog': 'Atualizações',
      'footer.resources': 'Recursos',
      'footer.faq': 'Ajuda e FAQ',
      'footer.contact': 'Contato',
      'footer.github': 'Projeto no GitHub',
      'footer.legal': 'Legal',
      'footer.privacy': 'Política de Privacidade',
      'footer.terms': 'Termos e Condições',
      'footer.copyright': '© 2026 Danish Ansari. Código aberto sob a licença MIT.',
      'lang.modalTitle': 'Selecionar idioma / país',
      'lang.searchPlaceholder': 'Pesquisar idioma ou país (ex. Brasil, Portugal)...',
      'lang.noResults': 'Nenhum idioma ou país encontrado.',
      'lang.buttonTitle': 'Alterar idioma'
    },
    it: {
      'nav.features': 'Funzionalità',
      'nav.howItWorks': 'Come funziona',
      'nav.faq': 'FAQ',
      'nav.about': 'Info',
      'nav.updates': 'Aggiornamenti',
      'nav.install': 'Installa estensione',
      'hero.title': 'Accelera lezioni, corsi e video ovunque',
      'hero.lede': 'Prendi il controllo assoluto della velocità di riproduzione. Passa da 0.25x a 10.0x, usa scorciatoie personalizzate, regola con la rotellina del mouse e imposta regole per sito. Completamente offline e privato al 100%.',
      'hero.chrome': 'Aggiungi a Chrome (Gratis)',
      'hero.firefox': 'Ottieni componente Firefox',
      'hero.stat1': 'Controllo riproduzione',
      'hero.stat2Title': '100% Privato',
      'hero.stat2': 'Nessun cloud',
      'hero.stat3Title': 'Universale',
      'hero.stat3': 'Tutte le piattaforme video',
      'demo.eyebrow': 'Demo interattiva',
      'demo.title': 'Prova qui i gesti di velocità',
      'demo.subtitle': 'Avvia il video qui sotto per provare i controlli. Regola la velocità con i preset, il widget fluttuante o le scorciatoie da tastiera.',
      'demo.panelTitle': 'Pannello di controllo Sandbox',
      'demo.panelDesc': 'Clicca nel video e usa questi comandi:',
      'demo.presetsTitle': 'Preset rapidi',
      'demo.normal': '1.0x (Normale)',
      'demo.speedUp': 'Accelera',
      'demo.slowDown': 'Rallenta',
      'demo.reset': 'Ripristina (1x)',
      'demo.boost': 'Boost 2x',
      'demo.scroll': 'sul video',
      'cta.title': 'Inizia a controllare i tuoi video oggi',
      'cta.desc': 'Installa l’estensione leggera. Nessuna configurazione richiesta, 100% gratuita e open source.',
      'cta.download': 'Scarica per Chrome',
      'cta.how': 'Scopri come funziona',
      'footer.desc': 'Un’estensione browser open source progettata per ottimizzare lo studio e la visione su qualsiasi player video HTML5.',
      'footer.product': 'Prodotto',
      'footer.changelog': 'Novità',
      'footer.resources': 'Risorse',
      'footer.faq': 'Aiuto FAQ',
      'footer.contact': 'Contattaci',
      'footer.github': 'Progetto GitHub',
      'footer.legal': 'Note legali',
      'footer.privacy': 'Privacy Policy',
      'footer.terms': 'Termini e Condizioni',
      'footer.copyright': '© 2026 Danish Ansari. Open source con licenza MIT.',
      'lang.modalTitle': 'Seleziona lingua / paese',
      'lang.searchPlaceholder': 'Cerca lingua o paese (es. Italia, Giappone)...',
      'lang.noResults': 'Nessuna lingua o paese trovato.',
      'lang.buttonTitle': 'Cambia lingua'
    },
    hi: {
      'nav.features': 'विशेषताएँ',
      'nav.howItWorks': 'यह कैसे काम करता है',
      'nav.faq': 'सवाल-जवाब',
      'nav.about': 'हमारे बारे में',
      'nav.updates': 'अपडेट्स',
      'nav.install': 'एक्सटेंशन इंस्टॉल करें',
      'hero.title': 'कहीं भी लेक्चर, कोर्स और वीडियो तेज़ करें',
      'hero.lede': 'प्लेबैक स्पीड पर पूरा नियंत्रण पाएं। 0.25x से 10.0x तक जाएं, कस्टम शॉर्टकट का उपयोग करें, माउस व्हील से स्पीड बदलें और हर वेबसाइट के लिए नियम सेट करें। पूरी तरह ऑफ़लाइन और 100% निजी।',
      'hero.chrome': 'Chrome में जोड़ें (मुफ़्त)',
      'hero.firefox': 'Firefox ऐड-ऑन प्राप्त करें',
      'hero.stat1': 'प्लेबैक नियंत्रण',
      'hero.stat2Title': '100% निजी',
      'hero.stat2': 'कोई क्लाउड स्टोरेज नहीं',
      'hero.stat3Title': 'यूनिवर्सल',
      'hero.stat3': 'सभी वीडियो प्लेटफ़ॉर्म',
      'demo.eyebrow': 'इंटरैक्टिव डेमो',
      'demo.title': 'यहीं प्लेबैक स्पीड जेस्चर आज़माएं',
      'demo.subtitle': 'नियंत्रणों को आज़माने के लिए नीचे वीडियो चलाएं। प्रीसेट, फ़्लोटिंग विजेट या कीबोर्ड शॉर्टकट से स्पीड बदलें।',
      'demo.panelTitle': 'सैंडबॉक्स कंट्रोल पैनल',
      'demo.panelDesc': 'वीडियो पर क्लिक करें और इन नियंत्रणों का उपयोग करें:',
      'demo.presetsTitle': 'त्वरित स्पीड प्रीसेट',
      'demo.normal': '1.0x (सामान्य)',
      'demo.speedUp': 'तेज़ करें',
      'demo.slowDown': 'धीमा करें',
      'demo.reset': 'रीसेट (1x)',
      'demo.boost': '2x बूस्ट',
      'demo.scroll': 'वीडियो के ऊपर',
      'cta.title': 'आज ही अपने वीडियो प्लेबैक को नियंत्रित करें',
      'cta.desc': 'हल्का ब्राउज़र एक्सटेंशन इंस्टॉल करें। कोई सेटअप नहीं, 100% मुफ़्त और ओपन सोर्स।',
      'cta.download': 'Chrome एक्सटेंशन डाउनलोड करें',
      'cta.how': 'जानें यह कैसे काम करता है',
      'footer.desc': 'किसी भी HTML5 वीडियो प्लेयर पर वीडियो लर्निंग और प्लेबैक स्पीड को बेहतर बनाने के लिए बनाया गया ओपन-सोर्स ब्राउज़र एक्सटेंशन।',
      'footer.product': 'उत्पाद',
      'footer.changelog': 'चेंजलॉग और अपडेट्स',
      'footer.resources': 'संसाधन',
      'footer.faq': 'सहायता और FAQ',
      'footer.contact': 'संपर्क करें',
      'footer.github': 'GitHub प्रोजेक्ट',
      'footer.legal': 'कानूनी',
      'footer.privacy': 'गोपनीयता नीति',
      'footer.terms': 'नियम और शर्तें',
      'footer.copyright': '© 2026 Danish Ansari. MIT लाइसेंस के तहत ओपन सोर्स।',
      'lang.modalTitle': 'भाषा / देश चुनें',
      'lang.searchPlaceholder': 'भाषा या देश खोजें (जैसे India, Hindi, Japan)...',
      'lang.noResults': 'कोई भाषा या देश नहीं मिला।',
      'lang.buttonTitle': 'भाषा बदलें'
    },
    ja: {
      'nav.features': '機能',
      'nav.howItWorks': '使い方',
      'nav.faq': 'よくある質問',
      'nav.about': '概要',
      'nav.updates': '更新履歴',
      'nav.install': '拡張機能をインストール',
      'hero.title': 'あらゆる動画・講義・コースの再生速度を自在に',
      'hero.lede': '再生速度を完全にコントロール。0.25x〜10.0xの速度変更、カスタムショートカット、マウスホイール操作、サイトごとのルール設定に対応。完全オフラインで100%プライバシー保護。',
      'hero.chrome': 'Chromeに追加（無料）',
      'hero.firefox': 'Firefoxアドオンを取得',
      'hero.stat1': '再生コントロール',
      'hero.stat2Title': '100% プライベート',
      'hero.stat2': 'クラウド保存なし',
      'hero.stat3Title': 'ユニバーサル',
      'hero.stat3': '全動画サイト対応',
      'demo.eyebrow': 'インタラクティブデモ',
      'demo.title': 'ここで再生速度コントロールを体験',
      'demo.subtitle': '下の動画を再生して操作をお試しください。プリセット、フローティングウィジェット、またはキーボードショートカットで速度を調整できます。',
      'demo.panelTitle': 'サンドボックス操作パネル',
      'demo.panelDesc': '動画をクリックしてフォーカスし、以下の操作をお試しください：',
      'demo.presetsTitle': 'クイック速度プリセット',
      'demo.normal': '1.0x（標準）',
      'demo.speedUp': '速度を上げる',
      'demo.slowDown': '速度を下げる',
      'demo.reset': 'リセット (1x)',
      'demo.boost': '2倍速ブースト',
      'demo.scroll': '動画上でスクロール',
      'cta.title': '今すぐ動画再生をコントロールしよう',
      'cta.desc': '軽量なブラウザ拡張機能をインストール。設定不要、完全無料・オープンソース。',
      'cta.download': 'Chrome拡張機能をダウンロード',
      'cta.how': '使い方を見る',
      'footer.desc': 'あらゆるHTML5動画プレーヤーでの学習や視聴体験を最適化する、オープンソースのブラウザ拡張機能です。',
      'footer.product': '製品',
      'footer.changelog': '更新履歴',
      'footer.resources': 'リソース',
      'footer.faq': 'FAQ・ヘルプ',
      'footer.contact': 'お問い合わせ',
      'footer.github': 'GitHubプロジェクト',
      'footer.legal': '法的情報',
      'footer.privacy': 'プライバシーポリシー',
      'footer.terms': '利用規約',
      'footer.copyright': '© 2026 Danish Ansari. MITライセンスに基づくオープンソース。',
      'lang.modalTitle': '言語・国を選択',
      'lang.searchPlaceholder': '言語または国名を検索（例：日本、English、Brazil）...',
      'lang.noResults': '一致する言語または国が見つかりません。',
      'lang.buttonTitle': '言語を変更'
    },
    ko: {
      'nav.features': '기능',
      'nav.howItWorks': '작동 방식',
      'nav.faq': '자주 묻는 질문',
      'nav.about': '소개',
      'nav.updates': '업데이트',
      'nav.install': '확장 프로그램 설치',
      'hero.title': '어디서나 강의, 강좌, 동영상을 빠르게 재생하세요',
      'hero.lede': '재생 속도를 완벽하게 제어하세요. 0.25x에서 10.0x까지, 사용자 지정 단축키, 마우스 휠 조절, 사이트별 속도 규칙 설정을 지원합니다. 완전 오프라인 및 100% 개인정보 보호.',
      'hero.chrome': 'Chrome에 추가 (무료)',
      'hero.firefox': 'Firefox 부가 기능 받기',
      'hero.stat1': '재생 제어',
      'hero.stat2Title': '100% 프라이빗',
      'hero.stat2': '클라우드 저장 없음',
      'hero.stat3Title': '범용 지원',
      'hero.stat3': '모든 동영상 플랫폼',
      'demo.eyebrow': '인터랙티브 데모',
      'demo.title': '여기서 바로 속도 제어 제스처를 체험해 보세요',
      'demo.subtitle': '아래 동영상을 재생하고 프리셋, 플로팅 위젯 또는 키보드 단축키로 속도를 조절해 보세요.',
      'demo.panelTitle': '샌드박스 제어 패널',
      'demo.panelDesc': '동영상을 클릭한 후 다음 단축키를 사용해 보세요:',
      'demo.presetsTitle': '빠른 속도 프리셋',
      'demo.normal': '1.0x (기본)',
      'demo.speedUp': '속도 높이기',
      'demo.slowDown': '속도 낮추기',
      'demo.reset': '초기화 (1x)',
      'demo.boost': '2배속 부스트',
      'demo.scroll': '동영상 위에서 스크롤',
      'cta.title': '오늘 바로 동영상 재생을 제어하세요',
      'cta.desc': '가벼운 브라우저 확장 프로그램을 설치하세요. 별도 설정 없이 100% 무료 오픈 소스로 제공됩니다.',
      'cta.download': 'Chrome 확장 프로그램 다운로드',
      'cta.how': '작동 방식 보기',
      'footer.desc': '모든 HTML5 동영상 플레이어에서 학습과 시청 효율을 높여주는 오픈 소스 브라우저 확장 프로그램입니다.',
      'footer.product': '제품',
      'footer.changelog': '변경 로그',
      'footer.resources': '리소스',
      'footer.faq': 'FAQ 도움말',
      'footer.contact': '문의하기',
      'footer.github': 'GitHub 프로젝트',
      'footer.legal': '법적 고지',
      'footer.privacy': '개인정보 처리방침',
      'footer.terms': '이용약관',
      'footer.copyright': '© 2026 Danish Ansari. MIT 라이선스 오픈 소스.',
      'lang.modalTitle': '언어 / 국가 선택',
      'lang.searchPlaceholder': '언어 또는 국가 검색 (예: 대한민국, Korea, English)...',
      'lang.noResults': '일치하는 언어나 국가가 없습니다.',
      'lang.buttonTitle': '언어 변경'
    },
    'zh-CN': {
      'nav.features': '功能特色',
      'nav.howItWorks': '工作原理',
      'nav.faq': '常见问题',
      'nav.about': '关于',
      'nav.updates': '更新日志',
      'nav.install': '安装扩展',
      'hero.title': '随时随地加速网课、讲座与视频',
      'hero.lede': '全面掌控视频播放速度。支持 0.25x 至 10.0x 变速、自定义快捷键、鼠标滚轮调速及分网站记忆规则。完全离线运行，100% 保护隐私。',
      'hero.chrome': '添加到 Chrome（免费）',
      'hero.firefox': '获取 Firefox 附加组件',
      'hero.stat1': '播放速度控制',
      'hero.stat2Title': '100% 隐私安全',
      'hero.stat2': '无云端存储',
      'hero.stat3Title': '全平台通用',
      'hero.stat3': '支持所有视频网站',
      'demo.eyebrow': '交互式演示',
      'demo.title': '立即在此体验倍速控制手势',
      'demo.subtitle': '点击播放下方视频，使用预设按钮、悬浮控制条或键盘快捷键测试调速效果。',
      'demo.panelTitle': '沙盒控制面板',
      'demo.panelDesc': '点击视频获得焦点后，可使用以下控制方式：',
      'demo.presetsTitle': '快捷倍速预设',
      'demo.normal': '1.0x (正常)',
      'demo.speedUp': '加速',
      'demo.slowDown': '减速',
      'demo.reset': '重置 (1x)',
      'demo.boost': '2倍速临时加速',
      'demo.scroll': '在视频上滚动',
      'cta.title': '立即开始掌控你的视频播放体验',
      'cta.desc': '安装这款轻量级浏览器扩展。零配置开箱即用，100% 免费且完全开源。',
      'cta.download': '下载 Chrome 扩展',
      'cta.how': '查看工作原理',
      'footer.desc': '一款开源浏览器扩展，专为优化任意 HTML5 视频播放器的学习效率与观影体验而打造。',
      'footer.product': '产品',
      'footer.changelog': '更新日志',
      'footer.resources': '资源',
      'footer.faq': '常见问题与帮助',
      'footer.contact': '联系我们',
      'footer.github': 'GitHub 项目',
      'footer.legal': '法律信息',
      'footer.privacy': '隐私政策',
      'footer.terms': '服务条款',
      'footer.copyright': '© 2026 Danish Ansari. 基于 MIT 协议开源。',
      'lang.modalTitle': '选择语言 / 国家或地区',
      'lang.searchPlaceholder': '搜索语言或国家（例如：中国、Japan、English）...',
      'lang.noResults': '未找到匹配的语言或国家。',
      'lang.buttonTitle': '切换语言'
    },
    'zh-TW': {
      'nav.features': '功能特色',
      'nav.howItWorks': '運作原理',
      'nav.faq': '常見問題',
      'nav.about': '關於',
      'nav.updates': '更新日誌',
      'nav.install': '安裝擴充功能',
      'hero.title': '隨時隨地加速課程、講座與影片',
      'hero.lede': '全面掌控影片播放速度。支援 0.25x 至 10.0x 變速、自訂快速鍵、滑鼠滾輪調速及各網站獨立規則。完全離線運作，100% 保護隱私。',
      'hero.chrome': '新增至 Chrome（免費）',
      'hero.firefox': '取得 Firefox 附加元件',
      'hero.stat1': '播放速度控制',
      'hero.stat2Title': '100% 隱私安全',
      'hero.stat2': '無雲端儲存',
      'hero.stat3Title': '跨平台通用',
      'hero.stat3': '支援所有影片平台',
      'demo.eyebrow': '互動式示範',
      'demo.title': '立即在此體驗倍速控制手勢',
      'demo.subtitle': '點擊播放下方影片，使用預設按鈕、懸浮小工具或鍵盤快速鍵測試調速效果。',
      'demo.panelTitle': '沙盒控制面板',
      'demo.panelDesc': '點擊影片取得焦點後，可使用以下控制方式：',
      'demo.presetsTitle': '快速倍速預設',
      'demo.normal': '1.0x (正常)',
      'demo.speedUp': '加速',
      'demo.slowDown': '減速',
      'demo.reset': '重設 (1x)',
      'demo.boost': '2倍速暫時加速',
      'demo.scroll': '在影片上捲動',
      'cta.title': '立即開始掌控你的影片播放體驗',
      'cta.desc': '安裝這款輕量級瀏覽器擴充功能。無需繁瑣設定，100% 免費且完全開源。',
      'cta.download': '下載 Chrome 擴充功能',
      'cta.how': '查看運作原理',
      'footer.desc': '一款開源瀏覽器擴充功能，專為優化任何 HTML5 影片播放器的學習與觀影體驗而設計。',
      'footer.product': '產品',
      'footer.changelog': '更新日誌',
      'footer.resources': '資源',
      'footer.faq': '常見問題與說明',
      'footer.contact': '聯絡我們',
      'footer.github': 'GitHub 專案',
      'footer.legal': '法律資訊',
      'footer.privacy': '隱私權政策',
      'footer.terms': '服務條款',
      'footer.copyright': '© 2026 Danish Ansari. 採用 MIT 授權條款開源。',
      'lang.modalTitle': '選擇語言 / 國家或地區',
      'lang.searchPlaceholder': '搜尋語言或國家（例如：台灣、日本、English）...',
      'lang.noResults': '找不到相符的語言或國家。',
      'lang.buttonTitle': '切換語言'
    },
    ar: {
      'nav.features': 'المميزات',
      'nav.howItWorks': 'كيف يعمل',
      'nav.faq': 'الأسئلة الشائعة',
      'nav.about': 'حول',
      'nav.updates': 'التحديثات',
      'nav.install': 'تثبيت الإضافة',
      'hero.title': 'سرّع المحاضرات والدورات والفيديوهات في أي مكان',
      'hero.lede': 'تحكم بالكامل في سرعة التشغيل من 0.25x إلى 10.0x، باستخدام اختصارات مخصصة وعجلة الفأرة وقواعد مخصصة لكل موقع. يعمل دون إنترنت وبخصوصية 100%.',
      'hero.chrome': 'أضف إلى Chrome (مجاني)',
      'hero.firefox': 'احصل على إضافة Firefox',
      'hero.stat1': 'التحكم في التشغيل',
      'hero.stat2Title': 'خصوصية 100%',
      'hero.stat2': 'بدون تخزين سحابي',
      'hero.stat3Title': 'شامل',
      'hero.stat3': 'جميع منصات الفيديو',
      'demo.eyebrow': 'تجربة تفاعلية',
      'demo.title': 'جرّب إيماءات سرعة التشغيل هنا مباشرة',
      'demo.subtitle': 'شغّل الفيديو أدناه لتجربة عناصر التحكم. اضبط السرعة عبر الإعدادات المسبقة أو الأداة العائمة أو اختصارات لوحة المفاتيح.',
      'demo.panelTitle': 'لوحة تحكم التجربة',
      'demo.panelDesc': 'انقر داخل الفيديو ثم استخدم هذه الاختصارات:',
      'demo.presetsTitle': 'سرعات سريعة مسبقة',
      'demo.normal': '1.0x (عادي)',
      'demo.speedUp': 'تسريع',
      'demo.slowDown': 'إبطاء',
      'demo.reset': 'إعادة ضبط (1x)',
      'demo.boost': 'تسريع مؤقت 2x',
      'demo.scroll': 'فوق الفيديو',
      'cta.title': 'ابدأ بالتحكم في تشغيل الفيديو اليوم',
      'cta.desc': 'ثبّت إضافة المتصفح الخفيفة. بدون إعداد معقد، مجانية 100% ومفتوحة المصدر.',
      'cta.download': 'تنزيل إضافة Chrome',
      'cta.how': 'شاهد كيف يعمل',
      'footer.desc': 'إضافة متصفح مفتوحة المصدر مصممة لتحسين التعلم عبر الفيديو والتحكم بالسرعة على أي مشغل HTML5.',
      'footer.product': 'المنتج',
      'footer.changelog': 'سجل التغييرات',
      'footer.resources': 'الموارد',
      'footer.faq': 'المساعدة والأسئلة',
      'footer.contact': 'تواصل معنا',
      'footer.github': 'مشروع GitHub',
      'footer.legal': 'قانوني',
      'footer.privacy': 'سياسة الخصوصية',
      'footer.terms': 'الشروط والأحكام',
      'footer.copyright': '© 2026 Danish Ansari. مفتوح المصدر بموجب رخصة MIT.',
      'lang.modalTitle': 'اختر اللغة / الدولة',
      'lang.searchPlaceholder': 'ابحث عن لغة أو دولة (مثل: مصر، السعودية، Japan)...',
      'lang.noResults': 'لم يتم العثور على لغة أو دولة مطابقة.',
      'lang.buttonTitle': 'تغيير اللغة'
    },
    ru: {
      'nav.features': 'Функции',
      'nav.howItWorks': 'Как это работает',
      'nav.faq': 'Вопросы',
      'nav.about': 'О проекте',
      'nav.updates': 'Обновления',
      'nav.install': 'Установить',
      'hero.title': 'Ускоряйте лекции, курсы и видео на любых сайтах',
      'hero.lede': 'Полный контроль скорости воспроизведения от 0.25x до 10.0x: горячие клавиши, прокрутка колесом мыши и правила для каждого сайта. Полностью офлайн и 100% приватно.',
      'hero.chrome': 'Добавить в Chrome (Бесплатно)',
      'hero.firefox': 'Скачать для Firefox',
      'hero.stat1': 'Контроль скорости',
      'hero.stat2Title': '100% Приватно',
      'hero.stat2': 'Без облачного хранения',
      'hero.stat3Title': 'Универсально',
      'hero.stat3': 'Все видеоплатформы',
      'demo.eyebrow': 'Интерактивное демо',
      'demo.title': 'Попробуйте управление скоростью прямо здесь',
      'demo.subtitle': 'Запустите видео ниже, чтобы проверить управление. Меняйте скорость кнопками, плавающим виджетом или горячими клавишами.',
      'demo.panelTitle': 'Панель управления демо',
      'demo.panelDesc': 'Кликните по видео и используйте эти клавиши:',
      'demo.presetsTitle': 'Быстрые пресеты скорости',
      'demo.normal': '1.0x (Обычная)',
      'demo.speedUp': 'Ускорить',
      'demo.slowDown': 'Замедлить',
      'demo.reset': 'Сбросить (1x)',
      'demo.boost': 'Ускорение 2x',
      'demo.scroll': 'над видео',
      'cta.title': 'Начните управлять скоростью видео уже сегодня',
      'cta.desc': 'Установите лёгкое расширение для браузера. Без сложной настройки, 100% бесплатно и с открытым исходным кодом.',
      'cta.download': 'Скачать для Chrome',
      'cta.how': 'Как это работает',
      'footer.desc': 'Расширение с открытым исходным кодом для ускорения обучения и просмотра на любом HTML5-плеере.',
      'footer.product': 'Продукт',
      'footer.changelog': 'История изменений',
      'footer.resources': 'Ресурсы',
      'footer.faq': 'Частые вопросы',
      'footer.contact': 'Связаться с нами',
      'footer.github': 'Проект на GitHub',
      'footer.legal': 'Правовая информация',
      'footer.privacy': 'Политика конфиденциальности',
      'footer.terms': 'Условия использования',
      'footer.copyright': '© 2026 Danish Ansari. Открытый код под лицензией MIT.',
      'lang.modalTitle': 'Выберите язык / страну',
      'lang.searchPlaceholder': 'Поиск языка или страны (напр. Россия, Kazakhstan)...',
      'lang.noResults': 'Подходящий язык или страна не найдены.',
      'lang.buttonTitle': 'Сменить язык'
    },
    bn: {
      'nav.features': 'বৈশিষ্ট্য',
      'nav.howItWorks': 'কীভাবে কাজ করে',
      'nav.faq': 'প্রশ্নোত্তর',
      'nav.about': 'সম্পর্কে',
      'nav.updates': 'আপডেট',
      'nav.install': 'এক্সটেনশন ইনস্টল করুন',
      'hero.title': 'যেকোনো জায়গায় লেকচার, কোর্স ও ভিডিও দ্রুত দেখুন',
      'hero.lede': 'প্লেব্যাক স্পিডের সম্পূর্ণ নিয়ন্ত্রণ নিন। 0.25x থেকে 10.0x গতি, কাস্টম শর্টকাট, মাউস হুইল কন্ট্রোল এবং প্রতিটি সাইটের জন্য আলাদা নিয়ম সেট করুন। সম্পূর্ণ অফলাইন ও ১০০% নিরাপদ।',
      'hero.chrome': 'Chrome-এ যোগ করুন (বিনামূল্যে)',
      'hero.firefox': 'Firefox অ্যাড-অন নিন',
      'hero.stat1': 'প্লেব্যাক নিয়ন্ত্রণ',
      'hero.stat2Title': '১০০% প্রাইভেট',
      'hero.stat2': 'কোনো ক্লাউড স্টোরেজ নেই',
      'hero.stat3Title': 'সর্বজনীন',
      'hero.stat3': 'সব ভিডিও প্ল্যাটফর্ম',
      'cta.title': 'আজই আপনার ভিডিও প্লেব্যাক নিয়ন্ত্রণ শুরু করুন',
      'cta.desc': 'হালকা ব্রাউজার এক্সটেনশন ইনস্টল করুন। কোনো কনফিগারেশন ছাড়াই ১০০% ফ্রি এবং ওপেন সোর্স।',
      'cta.download': 'Chrome এক্সটেনশন ডাউনলোড',
      'cta.how': 'কীভাবে কাজ করে দেখুন',
      'footer.product': 'পণ্য',
      'footer.resources': 'রিসোর্স',
      'footer.legal': 'আইনি',
      'footer.privacy': 'গোপনীয়তা নীতি',
      'footer.terms': 'শর্তাবলী',
      'lang.modalTitle': 'ভাষা / দেশ নির্বাচন করুন',
      'lang.searchPlaceholder': 'ভাষা বা দেশ খুঁজুন (যেমন: Bangladesh, India)...',
      'lang.noResults': 'কোনো ভাষা বা দেশ পাওয়া যায়নি।',
      'lang.buttonTitle': 'ভাষা পরিবর্তন করুন'
    },
    ur: {
      'nav.features': 'خصوصیات',
      'nav.howItWorks': 'یہ کیسے کام کرتا ہے',
      'nav.faq': 'سوالات و جوابات',
      'nav.about': 'ہمارے بارے میں',
      'nav.updates': 'اپ ڈیٹس',
      'nav.install': 'ایکسٹینشن انسٹال کریں',
      'hero.title': 'کہیں بھی لیکچرز، کورسز اور ویڈیوز کی رفتار تیز کریں',
      'hero.lede': 'پلے بیک اسپیڈ پر مکمل کنٹرول حاصل کریں۔ 0.25x سے 10.0x تک جائیں، کسٹم شارٹ کٹس، ماؤس وہیل اور ہر ویب سائٹ کے لیے الگ اصول سیٹ کریں۔ مکمل طور پر آف لائن اور 100% نجی۔',
      'hero.chrome': 'Chrome میں شامل کریں (مفت)',
      'hero.firefox': 'Firefox ایڈ آن حاصل کریں',
      'hero.stat1': 'پلے بیک کنٹرول',
      'hero.stat2Title': '100% نجی',
      'hero.stat2': 'کوئی کلاؤڈ اسٹوریج نہیں',
      'hero.stat3Title': 'یونیورسل',
      'hero.stat3': 'تمام ویڈیو پلیٹ فارمز',
      'cta.title': 'آج ہی اپنی ویڈیو پلے بیک کو کنٹرول کرنا شروع کریں',
      'cta.desc': 'ہلکی پھلکی براؤزر ایکسٹینشن انسٹال کریں۔ کسی سیٹ اپ کی ضرورت نہیں، 100% مفت اور اوپن سورس۔',
      'cta.download': 'Chrome ایکسٹینشن ڈاؤن لوڈ کریں',
      'cta.how': 'دیکھیں یہ کیسے کام کرتا ہے',
      'footer.product': 'پروڈکٹ',
      'footer.resources': 'وسائل',
      'footer.legal': 'قانونی',
      'footer.privacy': 'رازداری کی پالیسی',
      'footer.terms': 'شرائط و ضوابط',
      'lang.modalTitle': 'زبان / ملک منتخب کریں',
      'lang.searchPlaceholder': 'زبان یا ملک تلاش کریں (مثلاً Pakistan, India)...',
      'lang.noResults': 'کوئی مماثل زبان یا ملک نہیں ملا۔',
      'lang.buttonTitle': 'زبان تبدیل کریں'
    },
    tr: {
      'nav.features': 'Özellikler',
      'nav.howItWorks': 'Nasıl Çalışır',
      'nav.faq': 'SSS',
      'nav.about': 'Hakkında',
      'nav.updates': 'Güncellemeler',
      'nav.install': 'Eklentiyi Kur',
      'hero.title': 'Dersleri, Kursları ve Videoları Her Yerde Hızlandırın',
      'hero.lede': 'Oynatma hızının tam kontrolünü elinize alın. 0.25x ile 10.0x arasında geçiş yapın, özel kısayollar ve fare tekerleği kullanın. Tamamen çevrimdışı ve %100 gizli.',
      'hero.chrome': 'Chrome’a Ekle (Ücretsiz)',
      'hero.firefox': 'Firefox Eklentisini Al',
      'hero.stat1': 'Oynatma Kontrolü',
      'hero.stat2Title': '%100 Gizli',
      'hero.stat2': 'Bulut Depolama Yok',
      'hero.stat3Title': 'Evrensel',
      'hero.stat3': 'Tüm Video Platformları',
      'cta.title': 'Video Oynatmanızı Bugün Kontrol Edin',
      'cta.desc': 'Hafif tarayıcı eklentisini kurun. Yapılandırma gerektirmez, %100 ücretsiz ve açık kaynaklıdır.',
      'cta.download': 'Chrome Eklentisini İndir',
      'cta.how': 'Nasıl Çalıştığını Gör',
      'footer.product': 'Ürün',
      'footer.resources': 'Kaynaklar',
      'footer.legal': 'Yasal',
      'footer.privacy': 'Gizlilik Politikası',
      'footer.terms': 'Kullanım Koşulları',
      'lang.modalTitle': 'Dil / Ülke Seçin',
      'lang.searchPlaceholder': 'Dil veya ülke ara (örn. Türkiye, Germany)...',
      'lang.noResults': 'Eşleşen dil veya ülke bulunamadı.',
      'lang.buttonTitle': 'Dili Değiştir'
    },
    id: {
      'nav.features': 'Fitur',
      'nav.howItWorks': 'Cara Kerja',
      'nav.faq': 'FAQ',
      'nav.about': 'Tentang',
      'nav.updates': 'Pembaruan',
      'nav.install': 'Pasang Ekstensi',
      'hero.title': 'Percepat Kuliah, Kursus, dan Video di Mana Saja',
      'hero.lede': 'Kendalikan penuh kecepatan pemutaran. Atur dari 0.25x hingga 10.0x, gunakan pintasan keyboard, gulir mouse, dan aturan per situs. Sepenuhnya offline dan 100% privat.',
      'hero.chrome': 'Tambahkan ke Chrome (Gratis)',
      'hero.firefox': 'Dapatkan Add-on Firefox',
      'hero.stat1': 'Kontrol Pemutaran',
      'hero.stat2Title': '100% Privat',
      'hero.stat2': 'Tanpa Penyimpanan Cloud',
      'hero.stat3Title': 'Universal',
      'hero.stat3': 'Semua Platform Video',
      'cta.title': 'Mulai Kendalikan Pemutaran Video Anda Hari Ini',
      'cta.desc': 'Pasang ekstensi browser ringan ini. Tanpa konfigurasi, 100% gratis, dan sumber terbuka.',
      'cta.download': 'Unduh Ekstensi Chrome',
      'cta.how': 'Lihat Cara Kerjanya',
      'footer.product': 'Produk',
      'footer.resources': 'Sumber Daya',
      'footer.legal': 'Legal',
      'footer.privacy': 'Kebijakan Privasi',
      'footer.terms': 'Syarat & Ketentuan',
      'lang.modalTitle': 'Pilih Bahasa / Negara',
      'lang.searchPlaceholder': 'Cari bahasa atau negara (mis. Indonesia, Japan)...',
      'lang.noResults': 'Bahasa atau negara tidak ditemukan.',
      'lang.buttonTitle': 'Ubah Bahasa'
    },
    vi: {
      'nav.features': 'Tính năng',
      'nav.howItWorks': 'Cách hoạt động',
      'nav.faq': 'Hỏi đáp',
      'nav.about': 'Giới thiệu',
      'nav.updates': 'Cập nhật',
      'nav.install': 'Cài đặt tiện ích',
      'hero.title': 'Tăng tốc bài giảng, khóa học và video ở mọi nơi',
      'hero.lede': 'Làm chủ hoàn toàn tốc độ phát. Điều chỉnh từ 0.25x đến 10.0x, dùng phím tắt tùy chỉnh, cuộn chuột và thiết lập quy tắc theo từng trang web. Hoàn toàn ngoại tuyến và riêng tư 100%.',
      'hero.chrome': 'Thêm vào Chrome (Miễn phí)',
      'hero.firefox': 'Tải tiện ích Firefox',
      'hero.stat1': 'Điều khiển phát lại',
      'hero.stat2Title': 'Riêng tư 100%',
      'hero.stat2': 'Không lưu trữ đám mây',
      'hero.stat3Title': 'Đa năng',
      'hero.stat3': 'Mọi nền tảng video',
      'cta.title': 'Bắt đầu kiểm soát tốc độ video ngay hôm nay',
      'cta.desc': 'Cài đặt tiện ích trình duyệt gọn nhẹ. Không cần cấu hình, miễn phí 100% và mã nguồn mở.',
      'cta.download': 'Tải tiện ích Chrome',
      'cta.how': 'Xem cách hoạt động',
      'footer.product': 'Sản phẩm',
      'footer.resources': 'Tài nguyên',
      'footer.legal': 'Pháp lý',
      'footer.privacy': 'Chính sách bảo mật',
      'footer.terms': 'Điều khoản & Điều kiện',
      'lang.modalTitle': 'Chọn ngôn ngữ / quốc gia',
      'lang.searchPlaceholder': 'Tìm ngôn ngữ hoặc quốc gia (vd: Vietnam, Japan)...',
      'lang.noResults': 'Không tìm thấy ngôn ngữ hoặc quốc gia phù hợp.',
      'lang.buttonTitle': 'Đổi ngôn ngữ'
    },
    nl: {
      'nav.features': 'Functies',
      'nav.howItWorks': 'Hoe het werkt',
      'nav.faq': 'FAQ',
      'nav.about': 'Over',
      'nav.updates': 'Updates',
      'nav.install': 'Extensie installeren',
      'hero.title': 'Versnel colleges, cursussen en video’s overal',
      'hero.lede': 'Neem volledige controle over de afspeelsnelheid. Kies van 0.25x tot 10.0x, gebruik eigen sneltoetsen, muiswielgebaren en regels per website. Volledig offline en 100% privé.',
      'hero.chrome': 'Toevoegen aan Chrome (Gratis)',
      'hero.firefox': 'Firefox-add-on downloaden',
      'hero.stat1': 'Afspeelbediening',
      'hero.stat2Title': '100% Privé',
      'hero.stat2': 'Geen cloudopslag',
      'hero.stat3Title': 'Universeel',
      'hero.stat3': 'Alle videoplatforms',
      'cta.title': 'Beheer vandaag nog je video-afspeelsnelheid',
      'cta.desc': 'Installeer de lichte browserextensie. Geen configuratie nodig, 100% gratis en open source.',
      'cta.download': 'Chrome-extensie downloaden',
      'cta.how': 'Bekijk hoe het werkt',
      'footer.product': 'Product',
      'footer.resources': 'Bronnen',
      'footer.legal': 'Juridisch',
      'footer.privacy': 'Privacybeleid',
      'footer.terms': 'Voorwaarden',
      'lang.modalTitle': 'Kies taal / land',
      'lang.searchPlaceholder': 'Zoek taal of land (bijv. Nederland, België)...',
      'lang.noResults': 'Geen overeenkomende taal of land gevonden.',
      'lang.buttonTitle': 'Taal wijzigen'
    },
    pl: {
      'nav.features': 'Funkcje',
      'nav.howItWorks': 'Jak to działa',
      'nav.faq': 'FAQ',
      'nav.about': 'O nas',
      'nav.updates': 'Aktualizacje',
      'nav.install': 'Zainstaluj rozszerzenie',
      'hero.title': 'Przyspieszaj wykłady, kursy i wideo w dowolnym miejscu',
      'hero.lede': 'Przejmij pełną kontrolę nad prędkością odtwarzania od 0.25x do 10.0x. Używaj skrótów klawiszowych, kółka myszy i reguł dla poszczególnych stron. W 100% offline i prywatnie.',
      'hero.chrome': 'Dodaj do Chrome (Za darmo)',
      'hero.firefox': 'Pobierz dodatek Firefox',
      'hero.stat1': 'Kontrola odtwarzania',
      'hero.stat2Title': '100% Prywatne',
      'hero.stat2': 'Bez chmury',
      'hero.stat3Title': 'Uniwersalne',
      'hero.stat3': 'Wszystkie platformy wideo',
      'cta.title': 'Zacznij kontrolować odtwarzanie już dziś',
      'cta.desc': 'Zainstaluj lekkie rozszerzenie przeglądarki. Bez konfiguracji, w 100% darmowe i open source.',
      'cta.download': 'Pobierz dla Chrome',
      'cta.how': 'Zobacz jak to działa',
      'footer.product': 'Produkt',
      'footer.resources': 'Zasoby',
      'footer.legal': 'Informacje prawne',
      'footer.privacy': 'Polityka prywatności',
      'footer.terms': 'Regulamin',
      'lang.modalTitle': 'Wybierz język / kraj',
      'lang.searchPlaceholder': 'Szukaj języka lub kraju (np. Polska, Germany)...',
      'lang.noResults': 'Nie znaleziono pasującego języka ani kraju.',
      'lang.buttonTitle': 'Zmień język'
    },
    th: {
      'nav.features': 'ฟีเจอร์',
      'nav.howItWorks': 'วิธีการทำงาน',
      'nav.faq': 'คำถามที่พบบ่อย',
      'nav.about': 'เกี่ยวกับ',
      'nav.updates': 'อัปเดต',
      'nav.install': 'ติดตั้งส่วนขยาย',
      'hero.title': 'เร่งความเร็ววิดีโอ คอร์สเรียน และเลกเชอร์ได้ทุกที่',
      'hero.lede': 'ควบคุมความเร็วการเล่นวิดีโอได้อย่างอิสระตั้งแต่ 0.25x ถึง 10.0x ด้วยคีย์ลัด เลื่อนลูกกลิ้งเมาส์ และตั้งค่าแยกตามเว็บไซต์ ทำงานแบบออฟไลน์และเป็นส่วนตัว 100%',
      'hero.chrome': 'เพิ่มใน Chrome (ฟรี)',
      'hero.firefox': 'รับส่วนเสริม Firefox',
      'hero.stat1': 'ควบคุมการเล่น',
      'hero.stat2Title': 'ส่วนตัว 100%',
      'hero.stat2': 'ไม่เก็บข้อมูลบนคลาวด์',
      'hero.stat3Title': 'รองรับทุกเว็บ',
      'hero.stat3': 'ทุกแพลตฟอร์มวิดีโอ',
      'cta.title': 'เริ่มควบคุมความเร็ววิดีโอของคุณได้แล้ววันนี้',
      'cta.desc': 'ติดตั้งส่วนขยายเบราว์เซอร์ขนาดเบา ไม่ต้องตั้งค่า ใช้งานฟรี 100% และเป็นโอเพนซอร์ส',
      'cta.download': 'ดาวน์โหลดส่วนขยาย Chrome',
      'cta.how': 'ดูวิธีการทำงาน',
      'footer.product': 'ผลิตภัณฑ์',
      'footer.resources': 'แหล่งข้อมูล',
      'footer.legal': 'กฎหมาย',
      'footer.privacy': 'นโยบายความเป็นส่วนตัว',
      'footer.terms': 'ข้อกำหนดและเงื่อนไข',
      'lang.modalTitle': 'เลือกภาษา / ประเทศ',
      'lang.searchPlaceholder': 'ค้นหาภาษาหรือประเทศ (เช่น Thailand, Japan)...',
      'lang.noResults': 'ไม่พบภาษาหรือประเทศที่ตรงกัน',
      'lang.buttonTitle': 'เปลี่ยนภาษา'
    }
  };

  let currentLang = 'en';
  let gtScriptLoaded = false;

  /**
   * Normalizes a browser locale string (e.g. "zh-Hant-TW", "en-US", "pt-BR")
   * to the closest matching code in WORLD_LANGUAGES.
   * @param {string} rawLocale - Raw BCP-47 locale tag
   * @returns {string} Matched language code or 'en'
   */
  function normalizeLocale(rawLocale) {
    if (!rawLocale) return 'en';
    const cleaned = rawLocale.trim();
    const lower = cleaned.toLowerCase();

    if (lower === 'he' || lower.startsWith('he-')) return 'iw';
    if (lower === 'zh-tw' || lower === 'zh-hk' || lower === 'zh-mo' || lower.includes('hant')) return 'zh-TW';
    if (lower === 'zh' || lower === 'zh-cn' || lower === 'zh-sg' || lower.includes('hans')) return 'zh-CN';

    const exact = WORLD_LANGUAGES.find(l => l.code.toLowerCase() === lower);
    if (exact) return exact.code;

    const base = lower.split('-')[0];
    const baseMatch = WORLD_LANGUAGES.find(l => l.code.toLowerCase() === base);
    return baseMatch ? baseMatch.code : 'en';
  }

  /**
   * Resolves the initial language from URL query param, localStorage, or browser preferences.
   * @returns {string} Language code
   */
  function detectInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang) {
      const normalized = normalizeLocale(urlLang);
      localStorage.setItem(STORAGE_KEY, normalized);
      return normalized;
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return normalizeLocale(stored);
    }

    const browserLocales = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || 'en'];

    for (const loc of browserLocales) {
      const matched = normalizeLocale(loc);
      if (matched !== 'en') return matched;
    }
    return 'en';
  }

  /**
   * Sets or clears the Google Translate cookie so full-page translation persists across pages.
   * @param {string} langCode - Target language code
   * @returns {void}
   */
  function setGoogleTranslateCookie(langCode) {
    const value = langCode === 'en' ? '' : `/en/${langCode}`;
    const expires = langCode === 'en' ? 'Thu, 01 Jan 1970 00:00:00 GMT' : '';
    const cookieSuffix = expires ? `; expires=${expires}; path=/` : '; path=/';
    document.cookie = `googtrans=${value}${cookieSuffix}`;
    if (window.location.hostname && window.location.hostname !== 'localhost') {
      document.cookie = `googtrans=${value}${cookieSuffix}; domain=.${window.location.hostname}`;
    }
  }

  /**
   * Loads Google Translate Website Element on demand to translate non-curated sections
   * and all 110+ additional world languages.
   * @param {string} targetLang - Target language code
   * @returns {void}
   */
  function triggerGoogleTranslate(targetLang) {
    if (targetLang === 'en') {
      setGoogleTranslateCookie('en');
      const combo = document.querySelector('.goog-te-combo');
      if (combo && combo.value !== 'en' && combo.value !== '') {
        window.location.reload();
      }
      return;
    }

    setGoogleTranslateCookie(targetLang);

    // If widget is already mounted, switch immediately
    const existingCombo = document.querySelector('.goog-te-combo');
    if (existingCombo) {
      existingCombo.value = targetLang;
      existingCombo.dispatchEvent(new Event('change'));
      return;
    }

    if (gtScriptLoaded) return;
    gtScriptLoaded = true;

    let container = document.getElementById('google_translate_element');
    if (!container) {
      container = document.createElement('div');
      container.id = 'google_translate_element';
      container.style.display = 'none';
      document.body.appendChild(container);
    }

    window.googleTranslateElementInit = function () {
      if (!window.google || !window.google.translate) return;
      new window.google.translate.TranslateElement({
        pageLanguage: 'en',
        autoDisplay: false
      }, 'google_translate_element');

      // Poll briefly until Google Translate populates .goog-te-combo options
      let attempts = 0;
      const pollTimer = setInterval(() => {
        attempts += 1;
        const combo = document.querySelector('.goog-te-combo');
        if (combo && combo.options && combo.options.length > 0) {
          clearInterval(pollTimer);
          if (targetLang !== 'en') {
            combo.value = targetLang;
            combo.dispatchEvent(new Event('change'));
          }
        } else if (attempts >= 30) {
          clearInterval(pollTimer);
        }
      }, 150);
    };

    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    // Why this exists: Fail silently when offline or when external translation scripts are blocked
    script.onerror = function () {};
    document.head.appendChild(script);
  }

  /**
   * Applies curated translations to elements with [data-i18n], updates document dir/lang,
   * and invokes the universal translation bridge when needed.
   * @param {string} langCode - Target language code
   * @param {boolean} isUserAction - Whether triggered explicitly by user click
   * @returns {void}
   */
  function applyLanguage(langCode, isUserAction = false) {
    currentLang = langCode;
    localStorage.setItem(STORAGE_KEY, langCode);

    const langObj = WORLD_LANGUAGES.find(l => l.code === langCode) || WORLD_LANGUAGES[0];
    const isRtl = Boolean(langObj.rtl || RTL_LANGS.has(langCode));

    document.documentElement.lang = langCode;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    const dict = TRANSLATIONS[langCode] || {};
    const enDict = TRANSLATIONS.en;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const translated = dict[key] || enDict[key];
      if (translated) {
        el.textContent = translated;
        // Why this exists: Prevent Google Translate from overwriting curated human translations
        if (dict[key] && langCode !== 'en') {
          el.classList.add('notranslate');
        } else {
          el.classList.remove('notranslate');
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = dict[key] || enDict[key] || '';
    });

    const badge = document.querySelector('.lang-btn-code');
    if (badge) {
      badge.textContent = langObj.native;
    }

    const langBtn = document.querySelector('.lang-btn');
    if (langBtn) {
      langBtn.title = dict['lang.buttonTitle'] || enDict['lang.buttonTitle'];
      langBtn.setAttribute('aria-label', `${langBtn.title}: ${langObj.native}`);
    }

    // Trigger universal full-page translation for non-English languages
    // (covers all subpages and any non-curated language worldwide)
    if (langCode !== 'en' || isUserAction) {
      triggerGoogleTranslate(langCode);
    }
  }

  /**
   * Builds and injects the searchable Language & Country Picker modal into the DOM.
   * @returns {void}
   */
  function initLanguageModal() {
    const langBtn = document.querySelector('.lang-btn');
    if (!langBtn) return;

    const modal = document.createElement('div');
    modal.className = 'lang-modal-backdrop notranslate';
    modal.id = 'lang-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="lang-modal">
        <div class="lang-modal-header">
          <h3 data-i18n="lang.modalTitle">Select Language / Country</h3>
          <button type="button" class="lang-modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="lang-search-wrap">
          <input type="search" class="lang-search" data-i18n-placeholder="lang.searchPlaceholder" placeholder="Search language or country (e.g. Japan, Arabic, Brazil)..." autocomplete="off">
        </div>
        <div class="lang-list" role="listbox"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector('.lang-modal-close');
    const searchInput = modal.querySelector('.lang-search');
    const listEl = modal.querySelector('.lang-list');

    function renderList(filter = '') {
      const q = filter.trim().toLowerCase();
      const matches = WORLD_LANGUAGES.filter(l =>
        !q ||
        l.native.toLowerCase().includes(q) ||
        l.name.toLowerCase().includes(q) ||
        l.code.toLowerCase().includes(q) ||
        l.countries.toLowerCase().includes(q)
      );

      if (matches.length === 0) {
        const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
        listEl.innerHTML = `<div class="lang-empty">${dict['lang.noResults'] || TRANSLATIONS.en['lang.noResults']}</div>`;
        return;
      }

      listEl.innerHTML = matches.map(l => {
        const activeClass = l.code === currentLang ? ' active' : '';
        return `
          <button type="button" class="lang-option${activeClass}" data-lang="${l.code}" role="option" aria-selected="${l.code === currentLang}">
            <div class="lang-option-main">
              <span class="lang-native">${l.native}</span>
              <span class="lang-english">${l.name}</span>
            </div>
            <div class="lang-countries">${l.countries}</div>
          </button>
        `;
      }).join('');
    }

    function openModal() {
      renderList('');
      searchInput.value = '';
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      setTimeout(() => searchInput.focus(), 50);
    }

    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    }

    langBtn.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) {
        closeModal();
      }
    });

    searchInput.addEventListener('input', (e) => {
      renderList(e.target.value);
    });

    listEl.addEventListener('click', (e) => {
      const opt = e.target.closest('.lang-option');
      if (!opt) return;
      const code = opt.getAttribute('data-lang');
      closeModal();
      applyLanguage(code, true);
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initLanguageModal();
    const initialLang = detectInitialLanguage();
    applyLanguage(initialLang, false);
  });
})();
