/* ==========================================================================
   AURELIA VAULT — Executive Horology & Fine Jewelry Storefront Engine
   Pure HTML5 + CSS3 + Vanilla JS · Keeps only index.html, style.css, script.js
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STORAGE KEYS, MULTI-LANGUAGE DICTIONARY & LUXURY CATALOG DEFAULTS
     ------------------------------------------------------------------------ */
  const STORAGE_KEY_CART = 'aureliaVaultCart';
  const STORAGE_KEY_PRODUCTS = 'aureliaVaultProductsV2';
  const STORAGE_KEY_ORDERS = 'aureliaVaultOrders';
  const STORAGE_KEY_USERS = 'aureliaVaultUsers';
  const STORAGE_KEY_SESSION = 'aureliaVaultSession';
  const STORAGE_KEY_LANG = 'aureliaVaultLang';

  const PACK_MULTIPLIERS = {
    1: { key: 'packSingleLabel', discount: 0 },
    2: { key: 'pack2', discount: 0.05 },
    3: { key: 'pack3Long', discount: 0.1 },
  };

  const GLOW_BTN_TEXT_MAP = {
    '125, 168, 214': '#09090b',
    '225, 29, 72': '#ffffff',
  };

  const I18N = {
    en: {
      navHome: 'Home',
      navProducts: 'Collection',
      navAbout: 'Maison',
      navAdmin: 'Admin',
      navAdminPanel: 'Admin Panel',
      navLogin: 'Login',
      navRegister: 'Register',
      navLogout: 'Logout',
      navCart: 'Cart',
      heroKicker: 'PRIVATE VAULT · HAUTE HORLOGERIE & FINE JEWELRY',
      heroTitleLead: 'Timeless',
      heroTitleAccent: 'Prestige',
      heroSubtitle:
        'Bespoke mechanical timepieces, executive signet rings, and fine diamond earrings crafted in 18k gold and 950 platinum.',
      showcaseStock: 'Private Vault · Insured Delivery',
      addToCart: 'Add to Cart',
      addBtnUpper: 'RESERVE PIECE',
      addedUpper: 'RESERVED',
      inspectDetails: 'Inspect Details',
      detailsBtn: 'Details',
      shopAllFlavors: 'Explore Full Vault ↓',
      cansDelivered: 'Pieces Commissioned',
      caffeinePerCan: 'Hallmarked Purity',
      catalogKicker: 'PRIVATE COLLECTION · PRICES IN MAD',
      catalogTitleLead: 'Executive',
      catalogTitleAccent: 'Signature',
      catalogLead:
        'Hover any timepiece, ring, or earring pair to trigger its precious-metal luster and 3D tilt, inspect full specifications, or reserve directly.',
      searchPlaceholder: 'Search watches, rings, earrings...',
      catAll: 'All Pieces',
      catWatches: 'Watches',
      catRings: 'Rings',
      catEarrings: 'Earrings',
      sortFeatured: 'Sort: Featured',
      sortPriceAsc: 'Price: Low to High',
      sortPriceDesc: 'Price: High to Low',
      sortNameAsc: 'Name: A to Z',
      showingFlavors: 'Showing {shown} of {total} creations',
      clearFilters: 'Clear filters',
      noFlavorsMatch: 'No pieces match your search.',
      resetFilters: 'Reset Filters',
      aboutKicker: 'THE MAISON',
      aboutTitleLead: 'Crafted For',
      aboutTitleAccent: 'Leaders',
      aboutPara1:
        'Aurelia Vault curates mechanical chronographs, architectural 950 platinum dress watches, 18k gold signet rings, and diamond earrings tailored for executives and private collectors across Morocco with transparent MAD pricing.',
      aboutPara2:
        'Inspect precious alloys and gemstone proportions in 3D, select private collector editions, and reserve via armored Cash on Delivery or Private Bank Transfer.',
      aboutNoteStrong: 'Independent Atelier Showcase:',
      aboutNoteBody:
        'This digital salon saves orders, accounts, and catalog edits locally in your browser for demonstration with no automated card charges.',
      specsHeading: 'Atelier Craftsmanship Standard',
      specPurity: 'Precious Metal Hallmark',
      specClarity: 'Diamond & Stone Grade',
      specReserve: 'Horology Power Reserve',
      specFinishing: 'Hand-Beveled Finishing',
      footerCopy:
        '© 2026 Aurelia Vault — Private Horology & Fine Jewelry Salon · Casablanca & Geneva.',
      modalNutritionHeading: 'Atelier Specifications',
      viewStudio: 'Studio View',
      viewMacro: 'Macro Craft',
      viewSpecs: 'Master Specs',
      flavorProfile: 'Materials & Signature',
      selectPackSize: 'Select Commission Edition',
      packSingle: 'Single Piece',
      packSingleLabel: 'Boutique Presentation Box',
      pack2: 'Executive Duo (-5%)',
      pack3: 'Collector Trio (-10%)',
      pack3Long: 'Collector Trio Suite (-10%)',
      packPrice: 'Commission Price',
      inStock: 'Vault Ready',
      specMetal: 'Precious Metal',
      specCalibreStone: 'Calibre / Gemstone',
      specDimensions: 'Dimensions / Carat',
      specWeight: 'Gross Weight',
      specOrigin: 'Certification',
      specUnitPrice: 'Single Piece Price',
      drawerCartTitle: 'YOUR VAULT BAG',
      drawerCartSub: 'Saved automatically',
      drawerCheckoutTitle: 'PRIVATE RESERVATION',
      drawerCheckoutSub: 'Delivery & settlement details',
      drawerSummaryTitle: 'RESERVATION SUMMARY',
      drawerSummarySub: 'Saved locally in vault storage',
      emptyCart: 'Your vault bag is empty.',
      removeBtn: 'Remove',
      totalLabel: 'Total',
      checkoutBtn: 'PROCEED TO RESERVATION',
      backToCart: '← Back to Vault Bag',
      labelFullName: 'Full Name *',
      phFullName: 'e.g. Karim El Idrissi',
      labelPhone: 'Phone Number *',
      labelCity: 'City *',
      selectCity: 'Select city...',
      otherCity: 'Other City in Morocco',
      labelAddress: 'Delivery Address *',
      phAddress: 'Residence, avenue & suite',
      labelPaymentMethod: 'Settlement Method *',
      payCodTitle: 'Cash on Delivery',
      payCodSub: 'Armored courier arrival',
      payBankTitle: 'Bank Wire / RIB',
      payBankSub: 'Private bank transfer',
      storeRibLabel: 'Maison RIB (Moroccan Private Wire)',
      storeRibHolder: 'Account: AURELIA VAULT MAISON · Attijariwafa Private',
      labelYourBank: 'Your Bank *',
      selectBank: 'Select your bank...',
      labelBankHolder: 'Account Holder Name *',
      phBankHolder: 'Name on the bank account',
      labelBankRef: 'Wire Reference / Last 6 RIB Digits *',
      phBankRef: 'e.g. WIRE-894210 or 890123',
      codTotalLabel: 'Cash on Delivery Total',
      bankTotalLabel: 'Private Wire Total',
      codDisclosure:
        'No online payment is processed automatically. This saves your Cash on Delivery reservation locally.',
      bankDisclosure:
        'No online card charge is processed automatically. Your bank transfer reference is saved locally for verification.',
      confirmOrderBtn: 'CONFIRM RESERVATION',
      orderPreparedBadge: 'Private Reservation Prepared',
      confirmCopyCod:
        'Your armored Cash on Delivery reservation was saved locally. Settle upon courier arrival.',
      confirmCopyBank:
        'Your private bank wire reservation was saved locally. No online payment gateway was charged automatically.',
      continueBrowsingBtn: 'CONTINUE BROWSING',
      authKicker: 'AURELIA VAULT CONCIERGE',
      authSignIn: 'Sign In',
      authCreateAccount: 'Create Account',
      authRegisterBtn: 'Register Client Profile',
      phAuthName: 'e.g. Salma Benali',
      labelEmail: 'Email Address *',
      labelPassword: 'Password *',
      phPassword: 'Minimum 6 characters',
      authLocalNote: 'Client profiles and sessions are saved locally in your browser via localStorage.',
      adminKicker: 'MAISON MANAGEMENT · LOCALSTORAGE',
      adminTitle: 'Admin Dashboard',
      statFlavors: 'Pieces',
      statOrders: 'Orders',
      statUsers: 'Clients',
      adminUsersTab: 'Registered Clients',
      adminAddProduct: 'Add New Piece',
      adminEditProduct: 'Edit: {name}',
      cancelEdit: 'Cancel edit',
      adminProdNameLabel: 'Piece Name *',
      adminProdCatLabel: 'Category *',
      adminProdPriceLabel: 'Price (MAD) *',
      adminProdImgLabel: 'Studio Photo',
      adminProdGlowLabel: 'Metallic Aura Color',
      adminProdDescLabel: 'Description *',
      phProdDesc: 'Short craftsmanship note',
      saveProductBtn: 'Save Piece',
      adminCatalogItems: 'Vault Pieces',
      resetCatalogBtn: 'Reset Default Collection',
      adminCustomerOrders: 'Client Reservations',
      clearOrdersBtn: 'Clear All Orders',
      adminRegisteredAccounts: 'Registered Clients',
      editBtn: 'Edit',
      deleteBtn: 'Delete',
      noOrdersYet: 'No client reservations placed yet.',
      noUsersYet: 'No registered clients yet. Use Register in the navbar to create one.',
      errName: 'Enter your full name (min 3 characters).',
      errPhone: 'Enter a valid Moroccan phone (e.g. 0612345678).',
      errCity: 'Select your delivery city.',
      errAddress: 'Enter your residence & street address.',
      errBankName: 'Select your bank.',
      errBankHolder: 'Enter the account holder name.',
      errBankRef: 'Enter wire reference or last 6 RIB digits.',
      errEmail: 'Enter a valid email address.',
      errPassword: 'Password must be at least 6 characters.',
      errDuplicateEmail: 'An account with this email is already registered.',
      errBadLogin: 'Invalid email or password. Register first if you are new.',
      errAdminProduct: 'Enter a valid piece name, positive MAD price, and description.',
      toastAdded: '{name} reserved in bag',
      toastSignedOut: 'Signed out',
      toastWelcome: 'Welcome, {name}',
      toastSignedIn: 'Signed in as {name}',
      toastOrderSaved: 'Reservation #{ref} saved',
      toastLang: 'Language: English',
    },
    fr: {
      navHome: 'Accueil',
      navProducts: 'Collection',
      navAbout: 'Maison',
      navAdmin: 'Admin',
      navAdminPanel: 'Panneau Admin',
      navLogin: 'Connexion',
      navRegister: 'Inscription',
      navLogout: 'Déconnexion',
      navCart: 'Panier',
      heroKicker: 'COFFRE PRIVÉ · HAUTE HORLOGERIE & JOAILLERIE',
      heroTitleLead: 'Prestige',
      heroTitleAccent: 'Intemporel',
      heroSubtitle:
        "Montres mécaniques sur mesure, chevalières de direction et boucles d'oreilles en diamants façonnées en or 18 carats et platine 950.",
      showcaseStock: 'Coffre Privé · Livraison Assurée',
      addToCart: 'Réserver la pièce',
      addBtnUpper: 'RÉSERVER',
      addedUpper: 'RÉSERVÉ',
      inspectDetails: 'Voir les détails',
      detailsBtn: 'Détails',
      shopAllFlavors: 'Explorer toute la collection ↓',
      cansDelivered: 'Pièces commandées',
      caffeinePerCan: 'Pureté Poinçonnée',
      catalogKicker: 'COLLECTION PRIVÉE · PRIX EN MAD',
      catalogTitleLead: 'Signature',
      catalogTitleAccent: 'Exécutive',
      catalogLead:
        "Survolez chaque montre, bague ou paire de boucles d'oreilles pour révéler son éclat métallique et son relief 3D.",
      searchPlaceholder: 'Rechercher montres, bagues, boucles...',
      catAll: 'Toutes les pièces',
      catWatches: 'Montres',
      catRings: 'Bagues',
      catEarrings: "Boucles d'oreilles",
      sortFeatured: 'Tri : Sélection',
      sortPriceAsc: 'Prix : Croissant',
      sortPriceDesc: 'Prix : Décroissant',
      sortNameAsc: 'Nom : A à Z',
      showingFlavors: 'Affichage de {shown} sur {total} créations',
      clearFilters: 'Effacer les filtres',
      noFlavorsMatch: 'Aucune création ne correspond à votre recherche.',
      resetFilters: 'Réinitialiser',
      aboutKicker: 'LA MAISON',
      aboutTitleLead: 'Façonné Pour',
      aboutTitleAccent: 'Les Leaders',
      aboutPara1:
        "Aurelia Vault sélectionne des chronographes mécaniques, montres habillées en platine 950, chevalières en or 18k et boucles d'oreilles serties pour dirigeants et collectionneurs au Maroc.",
      aboutPara2:
        'Examinez les alliages précieux en 3D, choisissez une édition de collection et réservez par paiement sécurisé à la livraison ou virement bancaire privé.',
      aboutNoteStrong: "Salon d'Atelier Indépendant :",
      aboutNoteBody:
        'Ce salon numérique enregistre vos réservations et profils localement sans aucun débit bancaire automatique.',
      specsHeading: "Standards d'Atelier & Maîtrise",
      specPurity: 'Poinçon Métal Précieux',
      specClarity: 'Pureté Diamant & Pierre',
      specReserve: 'Réserve de Marche',
      specFinishing: 'Finitions Biseautées Main',
      footerCopy: '© 2026 Aurelia Vault — Haute Horlogerie & Joaillerie · Casablanca & Genève.',
      modalNutritionHeading: "Spécifications d'Atelier",
      viewStudio: 'Vue Studio',
      viewMacro: 'Détail Macro',
      viewSpecs: 'Fiche Technique',
      flavorProfile: 'Matériaux & Signature',
      selectPackSize: 'Édition de Commande',
      packSingle: 'Pièce Unique',
      packSingleLabel: 'Coffret Présentation Maison',
      pack2: 'Duo Exécutif (-5%)',
      pack3: 'Trio Collection (-10%)',
      pack3Long: 'Suite Trio Collection (-10%)',
      packPrice: 'Prix de Commande',
      inStock: 'Disponible en coffre',
      specMetal: 'Métal Précieux',
      specCalibreStone: 'Calibre / Gemme',
      specDimensions: 'Dimensions / Carat',
      specWeight: 'Poids Brut',
      specOrigin: 'Certification',
      specUnitPrice: 'Prix unitaire',
      drawerCartTitle: 'VOTRE SÉLECTION',
      drawerCartSub: 'Sauvegardée automatiquement',
      drawerCheckoutTitle: 'RÉSERVATION PRIVÉE',
      drawerCheckoutSub: 'Livraison & règlement',
      drawerSummaryTitle: 'RÉCAPITULATIF',
      drawerSummarySub: 'Enregistré localement',
      emptyCart: 'Votre sélection est vide.',
      removeBtn: 'Retirer',
      totalLabel: 'Total',
      checkoutBtn: 'FINALISER LA RÉSERVATION',
      backToCart: '← Retour à la sélection',
      labelFullName: 'Nom complet *',
      phFullName: 'ex. Karim El Idrissi',
      labelPhone: 'Téléphone *',
      labelCity: 'Ville *',
      selectCity: 'Choisir une ville...',
      otherCity: 'Autre ville au Maroc',
      labelAddress: 'Adresse de livraison *',
      phAddress: 'Résidence, avenue et suite',
      labelPaymentMethod: 'Mode de règlement *',
      payCodTitle: 'Paiement à la livraison',
      payCodSub: 'Coursier sécurisé',
      payBankTitle: 'Virement Bancaire / RIB',
      payBankSub: 'Transfert privé',
      storeRibLabel: 'RIB Maison (Virement Maroc)',
      storeRibHolder: 'Compte : AURELIA VAULT MAISON · Attijariwafa Private',
      labelYourBank: 'Votre Banque *',
      selectBank: 'Choisir votre banque...',
      labelBankHolder: 'Titulaire du compte *',
      phBankHolder: 'Nom sur le compte',
      labelBankRef: 'Référence virement / 6 derniers chiffres RIB *',
      phBankRef: 'ex. WIRE-894210 ou 890123',
      codTotalLabel: 'Total à la livraison',
      bankTotalLabel: 'Total virement privé',
      codDisclosure:
        'Aucun débit automatique en ligne. Votre réservation à la livraison est enregistrée localement.',
      bankDisclosure:
        'Aucun débit automatique par carte. Votre référence de virement est enregistrée localement.',
      confirmOrderBtn: 'CONFIRMER LA RÉSERVATION',
      orderPreparedBadge: 'Réservation Enregistrée',
      confirmCopyCod: 'Votre réservation avec paiement à la livraison est enregistrée localement.',
      confirmCopyBank: 'Votre demande par virement bancaire privé est enregistrée localement.',
      continueBrowsingBtn: 'CONTINUER LA VISITE',
      authKicker: 'CONCIERGERIE AURELIA VAULT',
      authSignIn: 'Connexion',
      authCreateAccount: 'Créer un compte',
      authRegisterBtn: 'Créer un profil client',
      phAuthName: 'ex. Salma Benali',
      labelEmail: 'Adresse Email *',
      labelPassword: 'Mot de passe *',
      phPassword: 'Minimum 6 caractères',
      authLocalNote: 'Profils et sessions sauvegardés localement via localStorage.',
      adminKicker: 'GESTION MAISON · LOCALSTORAGE',
      adminTitle: 'Tableau de bord Admin',
      statFlavors: 'Pièces',
      statOrders: 'Commandes',
      statUsers: 'Clients',
      adminUsersTab: 'Clients enregistrés',
      adminAddProduct: 'Ajouter une pièce',
      adminEditProduct: 'Modifier : {name}',
      cancelEdit: 'Annuler',
      adminProdNameLabel: 'Nom de la pièce *',
      adminProdCatLabel: 'Catégorie *',
      adminProdPriceLabel: 'Prix (MAD) *',
      adminProdImgLabel: 'Photo studio',
      adminProdGlowLabel: 'Éclat métallique',
      adminProdDescLabel: 'Description *',
      phProdDesc: 'Note artisanale courte',
      saveProductBtn: 'Enregistrer',
      adminCatalogItems: 'Pièces du coffre',
      resetCatalogBtn: 'Réinitialiser la collection',
      adminCustomerOrders: 'Réservations clients',
      clearOrdersBtn: 'Tout effacer',
      adminRegisteredAccounts: 'Clients inscrits',
      editBtn: 'Modifier',
      deleteBtn: 'Supprimer',
      noOrdersYet: 'Aucune réservation pour le moment.',
      noUsersYet: 'Aucun client inscrit.',
      errName: 'Entrez votre nom complet (min 3 caractères).',
      errPhone: 'Téléphone marocain valide requis (ex. 0612345678).',
      errCity: 'Sélectionnez votre ville.',
      errAddress: 'Entrez votre adresse complète.',
      errBankName: 'Sélectionnez votre banque.',
      errBankHolder: 'Entrez le nom du titulaire.',
      errBankRef: 'Entrez la référence de virement.',
      errEmail: 'Adresse email invalide.',
      errPassword: 'Mot de passe de 6 caractères minimum.',
      errDuplicateEmail: 'Cet email est déjà enregistré.',
      errBadLogin: 'Email ou mot de passe incorrect.',
      errAdminProduct: 'Entrez un nom, un prix positif en MAD et une description.',
      toastAdded: '{name} réservée dans le panier',
      toastSignedOut: 'Déconnecté',
      toastWelcome: 'Bienvenue, {name}',
      toastSignedIn: 'Connecté : {name}',
      toastOrderSaved: 'Réservation #{ref} enregistrée',
      toastLang: 'Langue : Français',
    },
    ar: {
      navHome: 'الرئيسية',
      navProducts: 'المجموعة',
      navAbout: 'الدار',
      navAdmin: 'الإدارة',
      navAdminPanel: 'لوحة الإدارة',
      navLogin: 'تسجيل الدخول',
      navRegister: 'إنشاء حساب',
      navLogout: 'تسجيل الخروج',
      navCart: 'الحقيبة',
      heroKicker: 'الخزنة الخاصة · الساعات الفاخرة والمجوهرات الراقية',
      heroTitleLead: 'فخامة',
      heroTitleAccent: 'خالدة',
      heroSubtitle:
        'ساعات ميكانيكية فاخرة، خواتم توقيع لرجال الأعمال، وأقراط ألماس مصاغة من الذهب عيار 18 والبلاتين 950.',
      showcaseStock: 'متوفر في الخزنة · توصيل مؤمّن',
      addToCart: 'احجز القطعة',
      addBtnUpper: 'احجز القطعة',
      addedUpper: 'تم الحجز',
      inspectDetails: 'عرض التفاصيل',
      detailsBtn: 'التفاصيل',
      shopAllFlavors: 'استكشف الخزنة الكاملة ↓',
      cansDelivered: 'قطعة تم تسليمها',
      caffeinePerCan: 'نقاء مختوم',
      catalogKicker: 'التشكيلة الخاصة · الأسعار بالدرهم المغربي',
      catalogTitleLead: 'توقيع',
      catalogTitleAccent: 'النخبة',
      catalogLead:
        'مرر المؤشر على أي ساعة أو خاتم أو قرط لإظهار البريق المعدني والحركة ثلاثية الأبعاد، أو احجز مباشرة.',
      searchPlaceholder: 'ابحث عن الساعات، الخواتم، الأقراط...',
      catAll: 'جميع القطع',
      catWatches: 'ساعات',
      catRings: 'خواتم',
      catEarrings: 'أقراط الأذن',
      sortFeatured: 'الترتيب: المختارة',
      sortPriceAsc: 'السعر: من الأقل للأعلى',
      sortPriceDesc: 'السعر: من الأعلى للأقل',
      sortNameAsc: 'الاسم: أ إلى ي',
      showingFlavors: 'عرض {shown} من {total} إبداعات',
      clearFilters: 'مسح الفلاتر',
      noFlavorsMatch: 'لا توجد قطع مطابقة لبحثك.',
      resetFilters: 'إعادة ضبط الفلاتر',
      aboutKicker: 'دار أوريليا',
      aboutTitleLead: 'صُممت',
      aboutTitleAccent: 'للقادة',
      aboutPara1:
        'تنتقي دار أوريليا ساعات الكرونوغراف الميكانيكية وساعات البلاتين 950 وخواتم الذهب والألماس المصممة خصيصاً لرجال الأعمال والمقتنين في المغرب بأسعار واضحة بالدرهم.',
      aboutPara2:
        'استعرض السبائك والأحجار الكريمة بتقنية ثلاثية الأبعاد واحجز عبر الدفع المؤمّن عند الاستلام أو التحويل البنكي الخاص.',
      aboutNoteStrong: 'معرض مستقل:',
      aboutNoteBody:
        'يحفظ هذا المعرض الرقمي الطلبات والحسابات محلياً في المتصفح دون أي اقتطاع بنكي تلقائي.',
      specsHeading: 'معايير الحرفية السويسرية',
      specPurity: 'ختم المعدن الثمين',
      specClarity: 'نقاء الألماس والأحجار',
      specReserve: 'احتياطي الطاقة للساعات',
      specFinishing: 'التشطيب اليدوي الدقيق',
      footerCopy: '© 2026 أوريليا فولت — دار الساعات الفاخرة والمجوهرات · الدار البيضاء وجنيف.',
      modalNutritionHeading: 'المواصفات الحرفية',
      viewStudio: 'عرض الاستوديو',
      viewMacro: 'تفاصيل دقيقة',
      viewSpecs: 'المواصفات التقنية',
      flavorProfile: 'المواد والتوقيع',
      selectPackSize: 'اختر باقة الاقتناء',
      packSingle: 'قطعة واحدة',
      packSingleLabel: 'علبة التقديم الفاخرة',
      pack2: 'ثنائي تنفيذي (-5%)',
      pack3: 'مجموعة ثلاثية (-10%)',
      pack3Long: 'طقم المقتنين الثلاثي (-10%)',
      packPrice: 'سعر الاقتناء',
      inStock: 'جاهز في الخزنة',
      specMetal: 'المعدن الثمين',
      specCalibreStone: 'العيار / الحجر الكريم',
      specDimensions: 'الأبعاد / القيراط',
      specWeight: 'الوزن الإجمالي',
      specOrigin: 'الشهادة',
      specUnitPrice: 'سعر القطعة الواحدة',
      drawerCartTitle: 'حقيبة المقتنيات',
      drawerCartSub: 'تُحفظ تلقائياً',
      drawerCheckoutTitle: 'حجز خاص',
      drawerCheckoutSub: 'بيانات التوصيل والتسوية',
      drawerSummaryTitle: 'ملخص الحجز',
      drawerSummarySub: 'محفوظ محلياً في المتصفح',
      emptyCart: 'حقيبة مقتنياتك فارغة.',
      removeBtn: 'حذف',
      totalLabel: 'المجموع',
      checkoutBtn: 'متابعة الحجز',
      backToCart: 'العودة إلى الحقيبة →',
      labelFullName: 'الاسم الكامل *',
      phFullName: 'مثال: كريم الإدريسي',
      labelPhone: 'رقم الهاتف *',
      labelCity: 'المدينة *',
      selectCity: 'اختر المدينة...',
      otherCity: 'مدينة أخرى في المغرب',
      labelAddress: 'عنوان التوصيل *',
      phAddress: 'الإقامة، الشارع ورقم المكتب أو الجناح',
      labelPaymentMethod: 'طريقة التسوية *',
      payCodTitle: 'الدفع عند الاستلام',
      payCodSub: 'توصيل خاص مؤمّن',
      payBankTitle: 'تحويل بنكي / RIB',
      payBankSub: 'تحويل خاص عبر البنك',
      storeRibLabel: 'الحساب البنكي للدار (RIB)',
      storeRibHolder: 'الحساب: AURELIA VAULT MAISON · التجاري وفا بنك الخاص',
      labelYourBank: 'البنك الخاص بك *',
      selectBank: 'اختر البنك...',
      labelBankHolder: 'اسم صاحب الحساب *',
      phBankHolder: 'الاسم المسجل في الحساب',
      labelBankRef: 'مرجع التحويل أو آخر 6 أرقام RIB *',
      phBankRef: 'مثال: WIRE-894210 أو 890123',
      codTotalLabel: 'المجموع عند الاستلام',
      bankTotalLabel: 'المجموع عبر التحويل البنكي',
      codDisclosure: 'لا يتم خصم أي مبلغ إلكترونياً. يتم حفظ طلب الدفع عند الاستلام محلياً.',
      bankDisclosure: 'لا يتم الخصم التلقائي للبطاقة. يتم حفظ مرجع التحويل محلياً للمراجعة.',
      confirmOrderBtn: 'تأكيد الحجز الخاص',
      orderPreparedBadge: 'تم تجهيز الحجز',
      confirmCopyCod: 'تم حفظ حجز الدفع عند الاستلام محلياً.',
      confirmCopyBank: 'تم حفظ طلب التحويل البنكي الخاص محلياً.',
      continueBrowsingBtn: 'مواصلة التصفح',
      authKicker: 'خدمة كبار الشخصيات AURELIA',
      authSignIn: 'تسجيل الدخول',
      authCreateAccount: 'إنشاء حساب',
      authRegisterBtn: 'تسجيل حساب عميل',
      phAuthName: 'مثال: سلمى بنعلي',
      labelEmail: 'البريد الإلكتروني *',
      labelPassword: 'كلمة المرور *',
      phPassword: '6 أحرف على الأقل',
      authLocalNote: 'تُحفظ ملفات العملاء والجلسات محلياً عبر localStorage.',
      adminKicker: 'إدارة الدار · LOCALSTORAGE',
      adminTitle: 'لوحة تحكم الإدارة',
      statFlavors: 'قطع',
      statOrders: 'طلبات',
      statUsers: 'عملاء',
      adminUsersTab: 'العملاء المسجلون',
      adminAddProduct: 'إضافة قطعة جديدة',
      adminEditProduct: 'تعديل: {name}',
      cancelEdit: 'إلغاء التعديل',
      adminProdNameLabel: 'اسم القطعة *',
      adminProdCatLabel: 'الفئة *',
      adminProdPriceLabel: 'السعر (درهم) *',
      adminProdImgLabel: 'صورة الاستوديو',
      adminProdGlowLabel: 'لون البريق المعدني',
      adminProdDescLabel: 'الوصف *',
      phProdDesc: 'وصف قصير للحرفية',
      saveProductBtn: 'حفظ القطعة',
      adminCatalogItems: 'قطع الخزنة',
      resetCatalogBtn: 'استعادة التشكيلة الافتراضية',
      adminCustomerOrders: 'حجوزات العملاء',
      clearOrdersBtn: 'مسح جميع الطلبات',
      adminRegisteredAccounts: 'العملاء المسجلون',
      editBtn: 'تعديل',
      deleteBtn: 'حذف',
      noOrdersYet: 'لا توجد حجوزات بعد.',
      noUsersYet: 'لا يوجد عملاء مسجلون بعد.',
      errName: 'أدخل الاسم الكامل (3 أحرف على الأقل).',
      errPhone: 'أدخل رقم هاتف مغربي صحيح (مثال 0612345678).',
      errCity: 'اختر مدينة التوصيل.',
      errAddress: 'أدخل عنوان التوصيل بالتفصيل.',
      errBankName: 'اختر البنك.',
      errBankHolder: 'أدخل اسم صاحب الحساب.',
      errBankRef: 'أدخل مرجع التحويل أو آخر 6 أرقام.',
      errEmail: 'أدخل بريداً إلكترونياً صحيحاً.',
      errPassword: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.',
      errDuplicateEmail: 'هذا البريد الإلكتروني مسجل مسبقاً.',
      errBadLogin: 'البريد الإلكتروني أو كلمة المرور غير صحيحة.',
      errAdminProduct: 'أدخل اسماً وسعراً صحيحاً ووصفاً للقطعة.',
      toastAdded: 'تم حجز {name} في الحقيبة',
      toastSignedOut: 'تم تسجيل الخروج',
      toastWelcome: 'مرحباً {name}',
      toastSignedIn: 'تم الدخول باسم {name}',
      toastOrderSaved: 'تم حفظ الحجز #{ref}',
      toastLang: 'اللغة: العربية',
    },
    ary: {
      navHome: 'الرئيسية',
      navProducts: 'المعروضات',
      navAbout: 'الدار',
      navAdmin: 'Admin',
      navAdminPanel: 'لوحة Admin',
      navLogin: 'دخول',
      navRegister: 'تسجيل',
      navLogout: 'خروج',
      navCart: 'السلة',
      heroKicker: 'خزنة الفخامة · مكانات، خواتم وحلقات الأذن',
      heroTitleLead: 'فخامة',
      heroTitleAccent: 'الأعيان',
      heroSubtitle:
        'مكانات سويسرية فاخرة، خواتم رجال الأعمال بالذهب و الأونيكس، وحلقات الألماس مصاغة بالذهب عيار 18 والبلاتين.',
      showcaseStock: 'متوفر فالخزنة · توصيل مؤمّن',
      addToCart: 'احجز القطعة',
      addBtnUpper: 'احجز القطعة',
      addedUpper: 'تحجزات',
      inspectDetails: 'شوف التفاصيل',
      detailsBtn: 'التفاصيل',
      shopAllFlavors: 'شوف كاع الموديلات ↓',
      cansDelivered: 'قطعة تباعت',
      caffeinePerCan: 'العيار المختوم',
      catalogKicker: 'تشكيلة رجال الأعمال · الثمن بالدرهم MAD',
      catalogTitleLead: 'توقيع',
      catalogTitleAccent: 'الفخامة',
      catalogLead:
        'حط السهم على أي ماڭانة ولا خاتم ولا حلقة باش تشوف اللمعان ديالها وتقلبها 3D ولا تحجزها ديريكت.',
      searchPlaceholder: 'قلب على الماڭانة، الخاتم، الحلقات...',
      catAll: 'كاع الموديلات',
      catWatches: 'مكانات',
      catRings: 'خواتم',
      catEarrings: 'حلقات الأذن',
      sortFeatured: 'الترتيب: المختارة',
      sortPriceAsc: 'الثمن: من الرخيص للغالي',
      sortPriceDesc: 'الثمن: من الغالي للرخيص',
      sortNameAsc: 'السمية: A ل Z',
      showingFlavors: 'كيبان {shown} من أصل {total} موديلات',
      clearFilters: 'حيد الفلتر',
      noFlavorsMatch: 'ما كاين حتى موديل بهاد السمية.',
      resetFilters: 'رجع كلشي',
      aboutKicker: 'على دار أوريليا',
      aboutTitleLead: 'مصاوبة',
      aboutTitleAccent: 'للنخبة',
      aboutPara1:
        'أوريليا فولت كتجمع أرقى المكانات السويسرية، خواتم الذهب عيار 18 والألماس، وحلقات الأذن الفاخرة لرجال الأعمال والناس المرفهين فالمغرب بأثمنة واضحة بالدرهم.',
      aboutPara2:
        'شوف التفاصيل والقيراط بتقنية 3D و احجز بالخلاص كاش عند التوصيل ولا بتحويل بنكي خاص.',
      aboutNoteStrong: 'معرض رقمي مستقل:',
      aboutNoteBody:
        'هاد الموقع كيسجل الطلبات والحسابات محلياً فالمتصفح وما كاين حتى اقتطاع أوتوماتيكي.',
      specsHeading: 'معايير الجودة والفخامة',
      specPurity: 'عيار المعدن الصافي',
      specClarity: 'نقاء الألماس والأحجار',
      specReserve: 'احتياطي الساعة',
      specFinishing: 'خدمة اليد المتقونة',
      footerCopy: '© 2026 أوريليا فولت — دار الساعات والمجوهرات · كازا وجنيف.',
      modalNutritionHeading: 'المواصفات الخاصة',
      viewStudio: 'صورة الاستوديو',
      viewMacro: 'صورة مقربة',
      viewSpecs: 'المواصفات',
      flavorProfile: 'المعادن والأحجار',
      selectPackSize: 'ختار العرض',
      packSingle: 'قطعة وحدة',
      packSingleLabel: 'علبة العرض الفاخرة',
      pack2: 'ثنائي تنفيذي (-5%)',
      pack3: 'مجموعة ثلاثية (-10%)',
      pack3Long: 'باك 3 قطع (-10%)',
      packPrice: 'ثمن الحجز',
      inStock: 'واجدة فالخزنة',
      specMetal: 'المعدن',
      specCalibreStone: 'العيار / الحجر',
      specDimensions: 'المقاس / القيراط',
      specWeight: 'الوزن',
      specOrigin: 'الشهادة',
      specUnitPrice: 'ثمن القطعة',
      drawerCartTitle: 'السلة ديالك',
      drawerCartSub: 'محفوظة أوتوماتيكياً',
      drawerCheckoutTitle: 'حجز خاص',
      drawerCheckoutSub: 'معلومات التوصيل والخلاص',
      drawerSummaryTitle: 'ملخص الحجز',
      drawerSummarySub: 'تسجل فالـ localStorage',
      emptyCart: 'السلة ديالك خاوية.',
      removeBtn: 'حيد',
      totalLabel: 'المجموع',
      checkoutBtn: 'كمل الحجز',
      backToCart: 'رجع للسلة →',
      labelFullName: 'السمية الكاملة *',
      phFullName: 'مثال: كريم الإدريسي',
      labelPhone: 'رقم الهاتف *',
      labelCity: 'المدينة *',
      selectCity: 'ختار المدينة...',
      otherCity: 'مدينة أخرى فالمغرب',
      labelAddress: 'العنوان ديالك *',
      phAddress: 'الفيلا، الإقامة، الشارع',
      labelPaymentMethod: 'طريقة الخلاص *',
      payCodTitle: 'الخلاص عند الاستلام',
      payCodSub: 'توصيل خاص مؤمّن',
      payBankTitle: 'الخلاص بالبنك / RIB',
      payBankSub: 'تحويل بنكي خاص',
      storeRibLabel: 'رقم RIB ديال الدار',
      storeRibHolder: 'الحساب: AURELIA VAULT MAISON · التجاري وفا بنك',
      labelYourBank: 'البنكة ديالك *',
      selectBank: 'ختار البنكة...',
      labelBankHolder: 'سمية مول الحساب *',
      phBankHolder: 'السمية لي فالحساب البنكي',
      labelBankRef: 'رقم التحويل ولا آخر 6 أرقام RIB *',
      phBankRef: 'مثال: WIRE-894210 ولا 890123',
      codTotalLabel: 'المجموع كاش عند التوصيل',
      bankTotalLabel: 'المجموع بالتحويل البنكي',
      codDisclosure: 'ما كاين حتى اقتطاع أونلاين. الحجز كيتسجل محلياً.',
      bankDisclosure: 'ما كاين حتى اقتطاع أوتوماتيكي. رقم التحويل كيتحفظ للمراجعة.',
      confirmOrderBtn: 'أكد الحجز دابا',
      orderPreparedBadge: 'الحجز تسجل بنجاح',
      confirmCopyCod: 'الحجز ديالك تسجل. غتخلص كاش ملي يوصلك الليفرور.',
      confirmCopyBank: 'طلب التحويل البنكي تسجل عند الإدارة للمراجعة.',
      continueBrowsingBtn: 'كمل التسوق',
      authKicker: 'خدمة كبار الشخصيات AURELIA',
      authSignIn: 'تسجيل الدخول',
      authCreateAccount: 'صايب حساب جديد',
      authRegisterBtn: 'تسجل دابا',
      phAuthName: 'مثال: سلمى بنعلي',
      labelEmail: 'الإيمايل *',
      labelPassword: 'كلمة السر *',
      phPassword: 'على الأقل 6 حروف',
      authLocalNote: 'الحسابات كيتسجلو محلياً فالمتصفح ديالك.',
      adminKicker: 'إدارة الخزنة · LOCALSTORAGE',
      adminTitle: 'لوحة Admin',
      statFlavors: 'قطع',
      statOrders: 'طلبات',
      statUsers: 'حسابات',
      adminUsersTab: 'العملاء المسجلين',
      adminAddProduct: 'زيد قطعة جديدة',
      adminEditProduct: 'عدل: {name}',
      cancelEdit: 'إلغاء',
      adminProdNameLabel: 'سمية القطعة *',
      adminProdCatLabel: 'الفئة *',
      adminProdPriceLabel: 'الثمن (MAD) *',
      adminProdImgLabel: 'التصويرة',
      adminProdGlowLabel: 'لون اللمعان',
      adminProdDescLabel: 'الوصف *',
      phProdDesc: 'وصف قصير للقطعة',
      saveProductBtn: 'سجل القطعة',
      adminCatalogItems: 'الموديلات الموجودة',
      resetCatalogBtn: 'رجع القائمة الأصلية',
      adminCustomerOrders: 'حجوزات الزبناء',
      clearOrdersBtn: 'مسح الطلبات',
      adminRegisteredAccounts: 'الحسابات المسجلة',
      editBtn: 'تعديل',
      deleteBtn: 'مسح',
      noOrdersYet: 'مازال ما كاين حتى حجز.',
      noUsersYet: 'مازال حتى واحد ما تسجل.',
      errName: 'كتب السمية الكاملة (3 حروف لفوق).',
      errPhone: 'كتب نمرة تيليفون مغربية صحيحة (بحال 0612345678).',
      errCity: 'ختار المدينة.',
      errAddress: 'كتب العنوان كامل.',
      errBankName: 'ختار البنكة ديالك.',
      errBankHolder: 'كتب سمية مول الحساب.',
      errBankRef: 'كتب رقم التحويل.',
      errEmail: 'الإيمايل ماشي صحيح.',
      errPassword: 'كلمة السر خصها 6 حروف لفوق.',
      errDuplicateEmail: 'هاد الإيمايل ديجا مسجل.',
      errBadLogin: 'الإيمايل ولا كلمة السر غالطين.',
      errAdminProduct: 'عمر السمية والثمن والوصف مزيان.',
      toastAdded: '{name} تزادت للسلة',
      toastSignedOut: 'خرجتي من الحساب',
      toastWelcome: 'مرحبا بك {name}',
      toastSignedIn: 'دخلتي بسمية {name}',
      toastOrderSaved: 'الحجز #{ref} تسجل',
      toastLang: 'اللغة: الدارجة',
    },
    es: {
      navHome: 'Inicio',
      navProducts: 'Colección',
      navAbout: 'Maison',
      navAdmin: 'Admin',
      navAdminPanel: 'Panel Admin',
      navLogin: 'Entrar',
      navRegister: 'Registro',
      navLogout: 'Salir',
      navCart: 'Bolsa',
      heroKicker: 'BÓVEDA PRIVADA · ALTA RELOJERÍA Y JOYERÍA',
      heroTitleLead: 'Prestigio',
      heroTitleAccent: 'Eterno',
      heroSubtitle:
        'Relojes mecánicos de autor, anillos sello ejecutivos y pendientes de diamantes forjados en oro de 18k y platino 950.',
      showcaseStock: 'Bóveda Privada · Envío Asegurado',
      addToCart: 'Reservar Pieza',
      addBtnUpper: 'RESERVAR',
      addedUpper: 'RESERVADO',
      inspectDetails: 'Ver detalles',
      detailsBtn: 'Detalles',
      shopAllFlavors: 'Explorar toda la colección ↓',
      cansDelivered: 'Piezas encargadas',
      caffeinePerCan: 'Pureza Certificada',
      catalogKicker: 'COLECCIÓN PRIVADA · PRECIOS EN MAD',
      catalogTitleLead: 'Firma',
      catalogTitleAccent: 'Ejecutiva',
      catalogLead:
        'Pasa el cursor sobre cada reloj, anillo o pendiente para activar su lustre metálico e inclinación 3D.',
      searchPlaceholder: 'Buscar relojes, anillos, pendientes...',
      catAll: 'Todas las piezas',
      catWatches: 'Relojes',
      catRings: 'Anillos',
      catEarrings: 'Pendientes',
      sortFeatured: 'Orden: Destacados',
      sortPriceAsc: 'Precio: Menor a mayor',
      sortPriceDesc: 'Precio: Mayor a menor',
      sortNameAsc: 'Nombre: A a Z',
      showingFlavors: 'Mostrando {shown} de {total} creaciones',
      clearFilters: 'Limpiar filtros',
      noFlavorsMatch: 'Ninguna pieza coincide con tu búsqueda.',
      resetFilters: 'Restablecer',
      aboutKicker: 'LA MAISON',
      aboutTitleLead: 'Creado Para',
      aboutTitleAccent: 'Líderes',
      aboutPara1:
        'Aurelia Vault selecciona cronógrafos mecánicos, relojes de platino 950, anillos sello de oro 18k y pendientes de diamantes para ejecutivos y coleccionistas.',
      aboutPara2:
        'Inspecciona aleaciones preciosas en 3D y reserva con entrega asegurada contra reembolso o transferencia bancaria privada.',
      aboutNoteStrong: 'Salón Independiente:',
      aboutNoteBody:
        'Este salón digital guarda reservas y cuentas localmente sin cargos automáticos en tarjeta.',
      specsHeading: 'Estándar de Alta Artesanía',
      specPurity: 'Sello de Metal Precioso',
      specClarity: 'Claridad de Diamantes',
      specReserve: 'Reserva de Marcha',
      specFinishing: 'Acabado Biselado a Mano',
      footerCopy: '© 2026 Aurelia Vault — Alta Relojería y Joyería · Casablanca & Ginebra.',
      modalNutritionHeading: 'Especificaciones de Taller',
      viewStudio: 'Vista Estudio',
      viewMacro: 'Detalle Macro',
      viewSpecs: 'Ficha Técnica',
      flavorProfile: 'Materiales y Firma',
      selectPackSize: 'Edición de Encargo',
      packSingle: 'Pieza Única',
      packSingleLabel: 'Estuche de Presentación',
      pack2: 'Dúo Ejecutivo (-5%)',
      pack3: 'Trío Coleccionista (-10%)',
      pack3Long: 'Suite Trío (-10%)',
      packPrice: 'Precio de Reserva',
      inStock: 'En bóveda',
      specMetal: 'Metal Precioso',
      specCalibreStone: 'Calibre / Gema',
      specDimensions: 'Dimensiones / Quilates',
      specWeight: 'Peso Bruto',
      specOrigin: 'Certificación',
      specUnitPrice: 'Precio unitario',
      drawerCartTitle: 'TU BOLSA PRIVADA',
      drawerCartSub: 'Guardado automáticamente',
      drawerCheckoutTitle: 'RESERVA PRIVADA',
      drawerCheckoutSub: 'Envío y liquidación',
      drawerSummaryTitle: 'RESUMEN DE RESERVA',
      drawerSummarySub: 'Guardado localmente',
      emptyCart: 'Tu bolsa privada está vacía.',
      removeBtn: 'Quitar',
      totalLabel: 'Total',
      checkoutBtn: 'PROCEDER A RESERVA',
      backToCart: '← Volver a la bolsa',
      labelFullName: 'Nombre completo *',
      phFullName: 'ej. Karim El Idrissi',
      labelPhone: 'Teléfono *',
      labelCity: 'Ciudad *',
      selectCity: 'Seleccionar ciudad...',
      otherCity: 'Otra ciudad en Marruecos',
      labelAddress: 'Dirección de entrega *',
      phAddress: 'Residencia, avenida y suite',
      labelPaymentMethod: 'Método de pago *',
      payCodTitle: 'Contra reembolso',
      payCodSub: 'Mensajería asegurada',
      payBankTitle: 'Transferencia / RIB',
      payBankSub: 'Transferencia bancaria privada',
      storeRibLabel: 'RIB Maison (Transferencia)',
      storeRibHolder: 'Cuenta: AURELIA VAULT MAISON · Attijariwafa Private',
      labelYourBank: 'Tu Banco *',
      selectBank: 'Selecciona tu banco...',
      labelBankHolder: 'Titular de cuenta *',
      phBankHolder: 'Nombre en la cuenta',
      labelBankRef: 'Referencia / Últimos 6 dígitos RIB *',
      phBankRef: 'ej. WIRE-894210',
      codTotalLabel: 'Total contra reembolso',
      bankTotalLabel: 'Total transferencia',
      codDisclosure: 'Sin cobro automático online. La reserva se guarda localmente.',
      bankDisclosure: 'Sin cargo automático en tarjeta. La referencia se guarda localmente.',
      confirmOrderBtn: 'CONFIRMAR RESERVA',
      orderPreparedBadge: 'Reserva Preparada',
      confirmCopyCod: 'Tu reserva contra reembolso ha sido guardada localmente.',
      confirmCopyBank: 'Tu solicitud por transferencia privada ha sido guardada localmente.',
      continueBrowsingBtn: 'SEGUIR EXPLORANDO',
      authKicker: 'CONSERJERÍA AURELIA',
      authSignIn: 'Iniciar sesión',
      authCreateAccount: 'Crear cuenta',
      authRegisterBtn: 'Registrar cliente',
      phAuthName: 'ej. Salma Benali',
      labelEmail: 'Correo electrónico *',
      labelPassword: 'Contraseña *',
      phPassword: 'Mínimo 6 caracteres',
      authLocalNote: 'Perfiles y sesiones guardados localmente vía localStorage.',
      adminKicker: 'GESTIÓN · LOCALSTORAGE',
      adminTitle: 'Panel de Administración',
      statFlavors: 'Piezas',
      statOrders: 'Pedidos',
      statUsers: 'Clientes',
      adminUsersTab: 'Clientes registrados',
      adminAddProduct: 'Añadir pieza',
      adminEditProduct: 'Editar: {name}',
      cancelEdit: 'Cancelar',
      adminProdNameLabel: 'Nombre de pieza *',
      adminProdCatLabel: 'Categoría *',
      adminProdPriceLabel: 'Precio (MAD) *',
      adminProdImgLabel: 'Foto estudio',
      adminProdGlowLabel: 'Brillo metálico',
      adminProdDescLabel: 'Descripción *',
      phProdDesc: 'Breve nota artesanal',
      saveProductBtn: 'Guardar Pieza',
      adminCatalogItems: 'Piezas de bóveda',
      resetCatalogBtn: 'Restaurar colección',
      adminCustomerOrders: 'Reservas de clientes',
      clearOrdersBtn: 'Borrar pedidos',
      adminRegisteredAccounts: 'Clientes registrados',
      editBtn: 'Editar',
      deleteBtn: 'Eliminar',
      noOrdersYet: 'Aún no hay reservas.',
      noUsersYet: 'Aún no hay clientes registrados.',
      errName: 'Ingresa tu nombre completo (mín. 3 caracteres).',
      errPhone: 'Teléfono marroquí válido (ej. 0612345678).',
      errCity: 'Selecciona tu ciudad.',
      errAddress: 'Ingresa tu dirección completa.',
      errBankName: 'Selecciona tu banco.',
      errBankHolder: 'Ingresa el titular.',
      errBankRef: 'Ingresa la referencia.',
      errEmail: 'Correo electrónico inválido.',
      errPassword: 'Mínimo 6 caracteres.',
      errDuplicateEmail: 'Este correo ya está registrado.',
      errBadLogin: 'Credenciales incorrectas.',
      errAdminProduct: 'Ingresa nombre, precio válido y descripción.',
      toastAdded: '{name} añadida a la bolsa',
      toastSignedOut: 'Sesión cerrada',
      toastWelcome: 'Bienvenido, {name}',
      toastSignedIn: 'Conectado como {name}',
      toastOrderSaved: 'Reserva #{ref} guardada',
      toastLang: 'Idioma: Español',
    },
    de: {
      navHome: 'Start',
      navProducts: 'Kollektion',
      navAbout: 'Maison',
      navAdmin: 'Admin',
      navAdminPanel: 'Admin-Panel',
      navLogin: 'Anmelden',
      navRegister: 'Registrieren',
      navLogout: 'Abmelden',
      navCart: 'Tasche',
      heroKicker: 'PRIVATER TRESOR · HAUTE HORLOGERIE & JUWELEN',
      heroTitleLead: 'Zeitloses',
      heroTitleAccent: 'Prestige',
      heroSubtitle:
        'Maßgefertigte mechanische Zeitmesser, Executive-Siegelringe und Diamant-Ohrringe aus 18k Gold und 950er Platin.',
      showcaseStock: 'Tresorbestand · Versicherter Versand',
      addToCart: 'Stück reservieren',
      addBtnUpper: 'RESERVIEREN',
      addedUpper: 'RESERVIERT',
      inspectDetails: 'Details ansehen',
      detailsBtn: 'Details',
      shopAllFlavors: 'Gesamte Kollektion ansehen ↓',
      cansDelivered: 'Stücke gefertigt',
      caffeinePerCan: 'Zertifizierte Reinheit',
      catalogKicker: 'PRIVATE KOLLEKTION · PREISE IN MAD',
      catalogTitleLead: 'Executive',
      catalogTitleAccent: 'Signatur',
      catalogLead:
        'Bewegen Sie die Maus über jedes Schmuckstück für Edelmetall-Schimmer und 3D-Ansicht.',
      searchPlaceholder: 'Uhren, Ringe, Ohrringe suchen...',
      catAll: 'Alle Stücke',
      catWatches: 'Uhren',
      catRings: 'Ringe',
      catEarrings: 'Ohrringe',
      sortFeatured: 'Sortierung: Empfohlen',
      sortPriceAsc: 'Preis: Aufsteigend',
      sortPriceDesc: 'Preis: Absteigend',
      sortNameAsc: 'Name: A bis Z',
      showingFlavors: '{shown} von {total} Kreationen angezeigt',
      clearFilters: 'Filter löschen',
      noFlavorsMatch: 'Keine Stücke gefunden.',
      resetFilters: 'Zurücksetzen',
      aboutKicker: 'DIE MAISON',
      aboutTitleLead: 'Geschaffen Für',
      aboutTitleAccent: 'Entscheider',
      aboutPara1:
        'Aurelia Vault kuratiert mechanische Chronographen, Platinuhren, 18k Siegelringe und Diamantohrringe für Führungskräfte und Sammler.',
      aboutPara2:
        'Prüfen Sie Edelmetalle in 3D und reservieren Sie per versicherter Nachnahme oder privater Banküberweisung.',
      aboutNoteStrong: 'Unabhängiger Salon:',
      aboutNoteBody: 'Bestellungen und Konten werden lokal gespeichert ohne automatische Belastung.',
      specsHeading: 'Atelier-Handwerksstandard',
      specPurity: 'Edelmetall-Punze',
      specClarity: 'Diamant-Reinheit',
      specReserve: 'Gangreserve',
      specFinishing: 'Handanglierung',
      footerCopy: '© 2026 Aurelia Vault — Haute Horlogerie & Juwelen · Casablanca & Genf.',
      modalNutritionHeading: 'Atelier-Spezifikationen',
      viewStudio: 'Studio-Ansicht',
      viewMacro: 'Makro-Detail',
      viewSpecs: 'Technische Daten',
      flavorProfile: 'Materialien & Signatur',
      selectPackSize: 'Edition wählen',
      packSingle: 'Einzelstück',
      packSingleLabel: 'Präsentationsbox',
      pack2: 'Executive Duo (-5%)',
      pack3: 'Sammler Trio (-10%)',
      pack3Long: 'Sammler Trio Suite (-10%)',
      packPrice: 'Reservierungspreis',
      inStock: 'Im Tresor',
      specMetal: 'Edelmetall',
      specCalibreStone: 'Kaliber / Edelstein',
      specDimensions: 'Maße / Karat',
      specWeight: 'Gewicht',
      specOrigin: 'Zertifikat',
      specUnitPrice: 'Stückpreis',
      drawerCartTitle: 'TRESORTASCHE',
      drawerCartSub: 'Automatisch gespeichert',
      drawerCheckoutTitle: 'RESERVIERUNG',
      drawerCheckoutSub: 'Lieferung & Zahlung',
      drawerSummaryTitle: 'ÜBERSICHT',
      drawerSummarySub: 'Lokal gespeichert',
      emptyCart: 'Ihre Tasche ist leer.',
      removeBtn: 'Entfernen',
      totalLabel: 'Gesamt',
      checkoutBtn: 'ZUR RESERVIERUNG',
      backToCart: '← Zurück zur Tasche',
      labelFullName: 'Vollständiger Name *',
      phFullName: 'z.B. Karim El Idrissi',
      labelPhone: 'Telefonnummer *',
      labelCity: 'Stadt *',
      selectCity: 'Stadt wählen...',
      otherCity: 'Andere Stadt in Marokko',
      labelAddress: 'Lieferadresse *',
      phAddress: 'Residenz, Allee & Suite',
      labelPaymentMethod: 'Zahlungsmethode *',
      payCodTitle: 'Nachnahme',
      payCodSub: 'Versicherter Kurier',
      payBankTitle: 'Banküberweisung / RIB',
      payBankSub: 'Private Überweisung',
      storeRibLabel: 'Maison RIB (Überweisung)',
      storeRibHolder: 'Konto: AURELIA VAULT MAISON · Attijariwafa Private',
      labelYourBank: 'Ihre Bank *',
      selectBank: 'Bank wählen...',
      labelBankHolder: 'Kontoinhaber *',
      phBankHolder: 'Name auf dem Konto',
      labelBankRef: 'Überweisungsreferenz *',
      phBankRef: 'z.B. WIRE-894210',
      codTotalLabel: 'Nachnahme Gesamt',
      bankTotalLabel: 'Überweisung Gesamt',
      codDisclosure: 'Keine automatische Online-Zahlung. Lokal gespeichert.',
      bankDisclosure: 'Keine automatische Kartenbelastung. Referenz lokal gespeichert.',
      confirmOrderBtn: 'RESERVIERUNG BESTÄTIGEN',
      orderPreparedBadge: 'Reservierung gespeichert',
      confirmCopyCod: 'Ihre Nachnahme-Reservierung wurde lokal gespeichert.',
      confirmCopyBank: 'Ihre private Banküberweisung wurde lokal gespeichert.',
      continueBrowsingBtn: 'WEITER ENTDECKEN',
      authKicker: 'AURELIA CONCIERGE',
      authSignIn: 'Anmelden',
      authCreateAccount: 'Konto erstellen',
      authRegisterBtn: 'Kundenprofil anlegen',
      phAuthName: 'z.B. Salma Benali',
      labelEmail: 'E-Mail-Adresse *',
      labelPassword: 'Passwort *',
      phPassword: 'Mindestens 6 Zeichen',
      authLocalNote: 'Profile werden lokal im Browser via localStorage gespeichert.',
      adminKicker: 'VERWALTUNG · LOCALSTORAGE',
      adminTitle: 'Admin-Dashboard',
      statFlavors: 'Stücke',
      statOrders: 'Aufträge',
      statUsers: 'Kunden',
      adminUsersTab: 'Registrierte Kunden',
      adminAddProduct: 'Neues Stück',
      adminEditProduct: 'Bearbeiten: {name}',
      cancelEdit: 'Abbrechen',
      adminProdNameLabel: 'Name *',
      adminProdCatLabel: 'Kategorie *',
      adminProdPriceLabel: 'Preis (MAD) *',
      adminProdImgLabel: 'Studiofoto',
      adminProdGlowLabel: 'Metall-Glanzfarbe',
      adminProdDescLabel: 'Beschreibung *',
      phProdDesc: 'Kurze Beschreibung',
      saveProductBtn: 'Speichern',
      adminCatalogItems: 'Tresor-Katalog',
      resetCatalogBtn: 'Standard wiederherstellen',
      adminCustomerOrders: 'Kundenreservierungen',
      clearOrdersBtn: 'Alle löschen',
      adminRegisteredAccounts: 'Registrierte Kunden',
      editBtn: 'Bearbeiten',
      deleteBtn: 'Löschen',
      noOrdersYet: 'Noch keine Reservierungen.',
      noUsersYet: 'Noch keine Kunden registriert.',
      errName: 'Vollständigen Namen eingeben (min. 3 Zeichen).',
      errPhone: 'Gültige marokkanische Nummer eingeben.',
      errCity: 'Stadt auswählen.',
      errAddress: 'Lieferadresse eingeben.',
      errBankName: 'Bank auswählen.',
      errBankHolder: 'Kontoinhaber eingeben.',
      errBankRef: 'Referenz eingeben.',
      errEmail: 'Gültige E-Mail eingeben.',
      errPassword: 'Mindestens 6 Zeichen erforderlich.',
      errDuplicateEmail: 'E-Mail bereits registriert.',
      errBadLogin: 'Falsche E-Mail oder Passwort.',
      errAdminProduct: 'Gültigen Namen, Preis und Beschreibung eingeben.',
      toastAdded: '{name} reserviert',
      toastSignedOut: 'Abgemeldet',
      toastWelcome: 'Willkommen, {name}',
      toastSignedIn: 'Angemeldet als {name}',
      toastOrderSaved: 'Reservierung #{ref} gespeichert',
      toastLang: 'Sprache: Deutsch',
    },
    it: {
      navHome: 'Home',
      navProducts: 'Collezione',
      navAbout: 'Maison',
      navAdmin: 'Admin',
      navAdminPanel: 'Pannello Admin',
      navLogin: 'Accedi',
      navRegister: 'Registrati',
      navLogout: 'Esci',
      navCart: 'Borsa',
      heroKicker: 'CAVEAU PRIVATO · ALTA OROLOGERIA E GIOIELLI',
      heroTitleLead: 'Prestigio',
      heroTitleAccent: 'Eterno',
      heroSubtitle:
        'Segnatempo meccanici su misura, anelli chevalier e orecchini con diamanti forgiati in oro 18k e platino 950.',
      showcaseStock: 'Caveau Privato · Consegna Assicurata',
      addToCart: 'Prenota Pezzo',
      addBtnUpper: 'PRENOTA',
      addedUpper: 'PRENOTATO',
      inspectDetails: 'Vedi dettagli',
      detailsBtn: 'Dettagli',
      shopAllFlavors: 'Esplora tutta la collezione ↓',
      cansDelivered: 'Pezzi commissionati',
      caffeinePerCan: 'Purezza Certificata',
      catalogKicker: 'COLLEZIONE PRIVATA · PREZZI IN MAD',
      catalogTitleLead: 'Firma',
      catalogTitleAccent: 'Esecutiva',
      catalogLead:
        'Passa sopra ogni orologio, anello o orecchino per attivarne il riflesso metallico e il 3D.',
      searchPlaceholder: 'Cerca orologi, anelli, orecchini...',
      catAll: 'Tutti i pezzi',
      catWatches: 'Orologi',
      catRings: 'Anelli',
      catEarrings: 'Orecchini',
      sortFeatured: 'Ordina: In evidenza',
      sortPriceAsc: 'Prezzo: Crescente',
      sortPriceDesc: 'Prezzo: Decrescente',
      sortNameAsc: 'Nome: A - Z',
      showingFlavors: 'Mostrati {shown} di {total} creazioni',
      clearFilters: 'Cancella filtri',
      noFlavorsMatch: 'Nessun pezzo trovato.',
      resetFilters: 'Ripristina',
      aboutKicker: 'LA MAISON',
      aboutTitleLead: 'Creato Per',
      aboutTitleAccent: 'I Leader',
      aboutPara1:
        'Aurelia Vault seleziona cronografi meccanici, orologi in platino 950, anelli in oro 18k e orecchini con diamanti per dirigenti e collezionisti.',
      aboutPara2:
        'Esamina le leghe preziose in 3D e prenota con consegna assicurata o bonifico bancario privato.',
      aboutNoteStrong: 'Salone Indipendente:',
      aboutNoteBody: 'Questo salone digitale salva prenotazioni localmente senza addebiti automatici.',
      specsHeading: "Standard d'Alta Manifattura",
      specPurity: 'Punzone Metallo Prezioso',
      specClarity: 'Purezza Diamanti',
      specReserve: 'Riserva di Carica',
      specFinishing: 'Finitura a Mano',
      footerCopy: '© 2026 Aurelia Vault — Alta Orologeria e Gioielleria · Casablanca & Ginevra.',
      modalNutritionHeading: 'Specifiche di Atelier',
      viewStudio: 'Vista Studio',
      viewMacro: 'Dettaglio Macro',
      viewSpecs: 'Scheda Tecnica',
      flavorProfile: 'Materiali e Firma',
      selectPackSize: 'Edizione',
      packSingle: 'Pezzo Singolo',
      packSingleLabel: 'Cofanetto Maison',
      pack2: 'Duo Esecutivo (-5%)',
      pack3: 'Trio Collezionista (-10%)',
      pack3Long: 'Suite Trio (-10%)',
      packPrice: 'Prezzo Prenotazione',
      inStock: 'Nel caveau',
      specMetal: 'Metallo Prezioso',
      specCalibreStone: 'Calibro / Gemma',
      specDimensions: 'Dimensioni / Carati',
      specWeight: 'Peso Lordo',
      specOrigin: 'Certificazione',
      specUnitPrice: 'Prezzo unitario',
      drawerCartTitle: 'LA TUA BORSA',
      drawerCartSub: 'Salvata automaticamente',
      drawerCheckoutTitle: 'PRENOTAZIONE',
      drawerCheckoutSub: 'Dettagli consegna e pagamento',
      drawerSummaryTitle: 'RIEPILOGO',
      drawerSummarySub: 'Salvato localmente',
      emptyCart: 'La borsa è vuota.',
      removeBtn: 'Rimuovi',
      totalLabel: 'Totale',
      checkoutBtn: 'PROCEDI',
      backToCart: '← Torna alla borsa',
      labelFullName: 'Nome completo *',
      phFullName: 'es. Karim El Idrissi',
      labelPhone: 'Telefono *',
      labelCity: 'Città *',
      selectCity: 'Seleziona città...',
      otherCity: 'Altra città in Marocco',
      labelAddress: 'Indirizzo di consegna *',
      phAddress: 'Residenza, viale e suite',
      labelPaymentMethod: 'Metodo di pagamento *',
      payCodTitle: 'Alla consegna',
      payCodSub: 'Corriere assicurato',
      payBankTitle: 'Bonifico / RIB',
      payBankSub: 'Trasferimento privato',
      storeRibLabel: 'RIB Maison (Bonifico)',
      storeRibHolder: 'Conto: AURELIA VAULT MAISON · Attijariwafa Private',
      labelYourBank: 'La tua banca *',
      selectBank: 'Seleziona banca...',
      labelBankHolder: 'Intestatario conto *',
      phBankHolder: 'Nome sul conto',
      labelBankRef: 'Riferimento bonifico *',
      phBankRef: 'es. WIRE-894210',
      codTotalLabel: 'Totale alla consegna',
      bankTotalLabel: 'Totale bonifico',
      codDisclosure: 'Nessun addebito automatico online. Salvato localmente.',
      bankDisclosure: 'Nessun addebito automatico su carta. Riferimento salvato localmente.',
      confirmOrderBtn: 'CONFERMA PRENOTAZIONE',
      orderPreparedBadge: 'Prenotazione Preparata',
      confirmCopyCod: 'Prenotazione alla consegna salvata localmente.',
      confirmCopyBank: 'Richiesta con bonifico privato salvata localmente.',
      continueBrowsingBtn: 'CONTINUA VISITA',
      authKicker: 'CONCIERGE AURELIA',
      authSignIn: 'Accedi',
      authCreateAccount: 'Crea Account',
      authRegisterBtn: 'Registra Profilo',
      phAuthName: 'es. Salma Benali',
      labelEmail: 'Email *',
      labelPassword: 'Password *',
      phPassword: 'Minimo 6 caratteri',
      authLocalNote: 'Profili salvati localmente tramite localStorage.',
      adminKicker: 'GESTIONE · LOCALSTORAGE',
      adminTitle: 'Dashboard Admin',
      statFlavors: 'Pezzi',
      statOrders: 'Ordini',
      statUsers: 'Clienti',
      adminUsersTab: 'Clienti registrati',
      adminAddProduct: 'Nuovo pezzo',
      adminEditProduct: 'Modifica: {name}',
      cancelEdit: 'Annulla',
      adminProdNameLabel: 'Nome pezzo *',
      adminProdCatLabel: 'Categoria *',
      adminProdPriceLabel: 'Prezzo (MAD) *',
      adminProdImgLabel: 'Foto studio',
      adminProdGlowLabel: 'Riflesso metallico',
      adminProdDescLabel: 'Descrizione *',
      phProdDesc: 'Breve nota artigianale',
      saveProductBtn: 'Salva Pezzo',
      adminCatalogItems: 'Pezzi in caveau',
      resetCatalogBtn: 'Ripristina collezione',
      adminCustomerOrders: 'Prenotazioni clienti',
      clearOrdersBtn: 'Cancella tutto',
      adminRegisteredAccounts: 'Clienti registrati',
      editBtn: 'Modifica',
      deleteBtn: 'Elimina',
      noOrdersYet: 'Nessuna prenotazione.',
      noUsersYet: 'Nessun cliente registrato.',
      errName: 'Inserisci il nome completo (min 3 caratteri).',
      errPhone: 'Inserisci un numero marocchino valido.',
      errCity: 'Seleziona la città.',
      errAddress: "Inserisci l'indirizzo.",
      errBankName: 'Seleziona la banca.',
      errBankHolder: "Inserisci l'intestatario.",
      errBankRef: 'Inserisci il riferimento.',
      errEmail: 'Email non valida.',
      errPassword: 'Minimo 6 caratteri.',
      errDuplicateEmail: 'Email già registrata.',
      errBadLogin: 'Credenziali non valide.',
      errAdminProduct: 'Inserisci nome, prezzo positivo e descrizione.',
      toastAdded: '{name} prenotato',
      toastSignedOut: 'Disconnesso',
      toastWelcome: 'Benvenuto, {name}',
      toastSignedIn: 'Accesso come {name}',
      toastOrderSaved: 'Prenotazione #{ref} salvata',
      toastLang: 'Lingua: Italiano',
    },
    pt: {
      navHome: 'Início',
      navProducts: 'Coleção',
      navAbout: 'Maison',
      navAdmin: 'Admin',
      navAdminPanel: 'Painel Admin',
      navLogin: 'Entrar',
      navRegister: 'Registar',
      navLogout: 'Sair',
      navCart: 'Bolsa',
      heroKicker: 'COFRE PRIVADO · ALTA RELOJOARIA E JOALHARIA',
      heroTitleLead: 'Prestígio',
      heroTitleAccent: 'Eterno',
      heroSubtitle:
        'Relógios mecânicos exclusivos, anéis de sinete executivos e brincos de diamante em ouro 18k e platina 950.',
      showcaseStock: 'Cofre Privado · Entrega Segurada',
      addToCart: 'Reservar Peça',
      addBtnUpper: 'RESERVAR',
      addedUpper: 'RESERVADO',
      inspectDetails: 'Ver detalhes',
      detailsBtn: 'Detalhes',
      shopAllFlavors: 'Explorar toda a coleção ↓',
      cansDelivered: 'Peças encomendadas',
      caffeinePerCan: 'Pureza Certificada',
      catalogKicker: 'COLEÇÃO PRIVADA · PREÇOS EM MAD',
      catalogTitleLead: 'Assinatura',
      catalogTitleAccent: 'Executiva',
      catalogLead:
        'Passe o cursor sobre qualquer relógio, anel ou brinco para ativar o brilho metálico e inclinação 3D.',
      searchPlaceholder: 'Procurar relógios, anéis, brincos...',
      catAll: 'Todas as peças',
      catWatches: 'Relógios',
      catRings: 'Anéis',
      catEarrings: 'Brincos',
      sortFeatured: 'Ordenar: Destaques',
      sortPriceAsc: 'Preço: Menor para maior',
      sortPriceDesc: 'Preço: Maior para menor',
      sortNameAsc: 'Nome: A a Z',
      showingFlavors: 'A mostrar {shown} de {total} criações',
      clearFilters: 'Limpar filtros',
      noFlavorsMatch: 'Nenhuma peça encontrada.',
      resetFilters: 'Repor filtros',
      aboutKicker: 'A MAISON',
      aboutTitleLead: 'Criado Para',
      aboutTitleAccent: 'Líderes',
      aboutPara1:
        'A Aurelia Vault reúne cronógrafos mecânicos, relógios em platina 950, anéis em ouro 18k e brincos de diamante para executivos e colecionadores.',
      aboutPara2:
        'Inspecione metais preciosos em 3D e reserve com entrega segurada contra entrega ou transferência bancária privada.',
      aboutNoteStrong: 'Salão Independente:',
      aboutNoteBody: 'Este salão digital guarda reservas localmente sem cobranças automáticas.',
      specsHeading: 'Padrão de Alta Relojoaria',
      specPurity: 'Contraste de Metal Precioso',
      specClarity: 'Pureza dos Diamantes',
      specReserve: 'Reserva de Marcha',
      specFinishing: 'Acabamento Manual',
      footerCopy: '© 2026 Aurelia Vault — Alta Relojoaria e Joalharia · Casablanca & Genebra.',
      modalNutritionHeading: 'Especificações de Atelier',
      viewStudio: 'Vista Estúdio',
      viewMacro: 'Detalhe Macro',
      viewSpecs: 'Ficha Técnica',
      flavorProfile: 'Materiais e Assinatura',
      selectPackSize: 'Edição de Reserva',
      packSingle: 'Peça Única',
      packSingleLabel: 'Caixa de Apresentação',
      pack2: 'Duo Executivo (-5%)',
      pack3: 'Trio Colecionador (-10%)',
      pack3Long: 'Suite Trio (-10%)',
      packPrice: 'Preço de Reserva',
      inStock: 'No cofre',
      specMetal: 'Metal Precioso',
      specCalibreStone: 'Calibre / Gema',
      specDimensions: 'Dimensões / Quilate',
      specWeight: 'Peso Bruto',
      specOrigin: 'Certificação',
      specUnitPrice: 'Preço unitário',
      drawerCartTitle: 'A TUA BOLSA',
      drawerCartSub: 'Guardada automaticamente',
      drawerCheckoutTitle: 'RESERVA PRIVADA',
      drawerCheckoutSub: 'Entrega e liquidação',
      drawerSummaryTitle: 'RESUMO',
      drawerSummarySub: 'Guardado localmente',
      emptyCart: 'A tua bolsa está vazia.',
      removeBtn: 'Remover',
      totalLabel: 'Total',
      checkoutBtn: 'FINALIZAR RESERVA',
      backToCart: '← Voltar à bolsa',
      labelFullName: 'Nome completo *',
      phFullName: 'ex. Karim El Idrissi',
      labelPhone: 'Telemóvel *',
      labelCity: 'Cidade *',
      selectCity: 'Selecionar cidade...',
      otherCity: 'Outra cidade em Marrocos',
      labelAddress: 'Morada de entrega *',
      phAddress: 'Residência, avenida e suite',
      labelPaymentMethod: 'Método de pagamento *',
      payCodTitle: 'Na entrega',
      payCodSub: 'Estafeta segurado',
      payBankTitle: 'Transferência / RIB',
      payBankSub: 'Transferência bancária privada',
      storeRibLabel: 'RIB Maison (Transferência)',
      storeRibHolder: 'Conta: AURELIA VAULT MAISON · Attijariwafa Private',
      labelYourBank: 'O teu banco *',
      selectBank: 'Selecionar banco...',
      labelBankHolder: 'Titular da conta *',
      phBankHolder: 'Nome na conta',
      labelBankRef: 'Referência da transferência *',
      phBankRef: 'ex. WIRE-894210',
      codTotalLabel: 'Total na entrega',
      bankTotalLabel: 'Total transferência',
      codDisclosure: 'Sem cobrança online automática. Guardado localmente.',
      bankDisclosure: 'Sem débito automático em cartão. Referência guardada localmente.',
      confirmOrderBtn: 'CONFIRMAR RESERVA',
      orderPreparedBadge: 'Reserva Preparada',
      confirmCopyCod: 'Reserva com pagamento na entrega guardada localmente.',
      confirmCopyBank: 'Pedido por transferência privada guardado localmente.',
      continueBrowsingBtn: 'CONTINUAR A EXPLORAR',
      authKicker: 'CONCIERGE AURELIA',
      authSignIn: 'Entrar',
      authCreateAccount: 'Criar Conta',
      authRegisterBtn: 'Registar Cliente',
      phAuthName: 'ex. Salma Benali',
      labelEmail: 'Email *',
      labelPassword: 'Palavra-passe *',
      phPassword: 'Mínimo 6 caracteres',
      authLocalNote: 'Perfis guardados localmente no navegador via localStorage.',
      adminKicker: 'GESTÃO · LOCALSTORAGE',
      adminTitle: 'Painel Admin',
      statFlavors: 'Peças',
      statOrders: 'Pedidos',
      statUsers: 'Clientes',
      adminUsersTab: 'Clientes registados',
      adminAddProduct: 'Adicionar peça',
      adminEditProduct: 'Editar: {name}',
      cancelEdit: 'Cancelar',
      adminProdNameLabel: 'Nome da peça *',
      adminProdCatLabel: 'Categoria *',
      adminProdPriceLabel: 'Preço (MAD) *',
      adminProdImgLabel: 'Foto estúdio',
      adminProdGlowLabel: 'Brilho metálico',
      adminProdDescLabel: 'Descrição *',
      phProdDesc: 'Breve descrição artesanal',
      saveProductBtn: 'Guardar Peça',
      adminCatalogItems: 'Peças do cofre',
      resetCatalogBtn: 'Repor coleção padrão',
      adminCustomerOrders: 'Reservas de clientes',
      clearOrdersBtn: 'Limpar tudo',
      adminRegisteredAccounts: 'Clientes registados',
      editBtn: 'Editar',
      deleteBtn: 'Eliminar',
      noOrdersYet: 'Ainda não existem reservas.',
      noUsersYet: 'Ainda não existem clientes.',
      errName: 'Insere o nome completo (mín. 3 caracteres).',
      errPhone: 'Insere um número marroquino válido.',
      errCity: 'Seleciona a cidade.',
      errAddress: 'Insere a morada completa.',
      errBankName: 'Seleciona o banco.',
      errBankHolder: 'Insere o titular.',
      errBankRef: 'Insere a referência.',
      errEmail: 'Email inválido.',
      errPassword: 'Mínimo 6 caracteres.',
      errDuplicateEmail: 'Email já registado.',
      errBadLogin: 'Credenciais inválidas.',
      errAdminProduct: 'Insere nome, preço válido e descrição.',
      toastAdded: '{name} reservada na bolsa',
      toastSignedOut: 'Sessão terminada',
      toastWelcome: 'Bem-vindo, {name}',
      toastSignedIn: 'Sessão iniciada: {name}',
      toastOrderSaved: 'Reserva #{ref} guardada',
      toastLang: 'Idioma: Português',
    },
  };

  const PRODUCT_I18N = {
    fr: {
      1: {
        description: 'Chronographe squelette automatique en or rose 18 carats.',
        fullDesc:
          'Boîtier en or rose 18k brossé main de 41 mm, cadran squelette ouvert, réserve de marche 72 h et bracelet en alligator noir cousu main.',
        flavorNotes: 'Or Rose 18k 750 · Calibre Squelette AV-01 · Cuir Alligator',
      },
      2: {
        description: 'Montre habillée exécutive en platine 950 et cadran obsidienne.',
        fullDesc:
          'Acier et platine 950 architectural, cadran bleu nuit soleillé, aiguilles dauphines polies et guichet date discret.',
        flavorNotes: 'Platine 950 · Cadran Obsidienne · Bracelet Intégré Brossé',
      },
      3: {
        description: 'Chevalière de direction en or jaune 18k et onyx noir biseauté.',
        fullDesc:
          'Anneau massif en or 18 carats martelé à la main, pierre onyx noir taille émeraude entourée d’un halo de diamants VVS1.',
        flavorNotes: 'Or Jaune 18k 750 · Onyx Noir Massif · Halo Diamants VVS1',
      },
      4: {
        description: 'Bague solidaire en platine et diamant taille émeraude.',
        fullDesc:
          'Diamant central taille émeraude 2,4 carats certifié GIA épaulé de deux baguettes effilées sur monture platine 950.',
        flavorNotes: 'Platine 950 · Diamant Taille Émeraude 2,4 ct · Baguettes Latérales',
      },
      5: {
        description: 'Puces d’oreilles architecturales en or champagne 18k et diamants.',
        fullDesc:
          'Paire de diamants taille princesse sertis clos dans un carré brossé en or champagne 18k avec fermoir sécurisé.',
        flavorNotes: 'Or Champagne 18k · Diamants Princesse 1,6 ct · Fermoir Sécurisé',
      },
      6: {
        description: 'Créoles huggie en or blanc et platine serties de saphirs noirs.',
        fullDesc:
          'Paire de créoles exécutives en or blanc 750 / platine 950 alternant saphirs noirs calibrés et diamants blancs.',
        flavorNotes: 'Platine 950 & Or Blanc · Saphirs Noirs · Diamants Brillants',
      },
      7: {
        description: 'Tourbillon volant en titane DLC noir et engrenages en or 18k.',
        fullDesc:
          'Garde-temps squelette en titane noir brossé doté d’un tourbillon volant à 6 heures et d’un pont en or 18k.',
        flavorNotes: 'Titane DLC Noir · Tourbillon Volant · Alligator & Caoutchouc',
      },
      8: {
        description: 'Montre GMT perpétuelle en or jaune 18k à cadran vert émeraude.',
        fullDesc:
          'Boîtier et bracelet intégral en or jaune 18 carats associés à une lunette céramique verte bicolore et double fuseau horaire.',
        flavorNotes: 'Or Jaune 18k · Cadran Soleil Émeraude · Lunette 24 Heures',
      },
      9: {
        description: 'Régulateur tourbillon en or rose 18k et verre saphir bombé.',
        fullDesc:
          'Calibre manufacture à remontage manuel avec réserve de marche 96 heures et ponts anglés main en or 18k.',
        flavorNotes: 'Or 18k Poli · Remontage Manuel 96h · Fond Saphir',
      },
      10: {
        description: 'Chronomètre GMT double fuseau en céramique mate et titane.',
        fullDesc:
          'Montre d’affaires résistante aux rayures combinant céramique technique noire, titane grade 5 et aiguille GMT or.',
        flavorNotes: 'Céramique Technique · Titane Grade 5 · Double Fuseau',
      },
      11: {
        description: 'Alliance biseautée en titane brossé, or rose 18k et diamants noirs.',
        fullDesc:
          'Anneau masculin architectural en titane sombre incrusté d’un canal central en or rose 18k serti de diamants noirs.',
        flavorNotes: 'Titane Brossé · Canal Or Rose 18k · Diamants Noirs',
      },
      12: {
        description: 'Bague royale en or blanc 18k et saphir bleu octogonal de 3,10 ct.',
        fullDesc:
          'Saphir bleu royal de Ceylan taille émeraude épaulé de diamants baguettes calibrés sur corps massif en or blanc 750.',
        flavorNotes: 'Or Blanc 18k · Saphir Royal 3,10 ct · Baguettes Diamant',
      },
      13: {
        description: 'Anneau éternité en platine rhodié noir et pavage de diamants.',
        fullDesc:
          'Bague contemporaine en platine traité ruthénium noir ornée d’une rangée continue de diamants blancs taille brillant.',
        flavorNotes: 'Platine Rhodié Noir · Pavage Continu · Confort Intérieur',
      },
      14: {
        description: 'Chevalière souveraine en or jaune 18k sertie d’un rubis birman.',
        fullDesc:
          'Or massif 18 carats sculpté à la main accueillant un rubis rouge sang de pigeon taille coussin et gravure interne.',
        flavorNotes: 'Or Massif 18k · Rubis Birman 2,2 ct · Polissage Miroir',
      },
      15: {
        description: 'Puces exécutives en rhodium noir, or 18k et diamants noirs.',
        fullDesc:
          'Paire de diamants noirs taille coussin sertis dans une double bordure en rhodium noir mat et or jaune martelé 18k.',
        flavorNotes: 'Or 18k & Rhodium Noir · Diamants Noirs 2,1 ct · Fermoir Vis',
      },
      16: {
        description: 'Créoles architecturales en or jaune 18k et diamants baguettes.',
        fullDesc:
          'Créoles épaisses facettées en or jaune 18 carats serties rail de diamants baguettes blancs d’une brillance continue.',
        flavorNotes: 'Or Jaune 18k · Diamants Baguettes 1,9 ct · Charnière Invisible',
      },
      17: {
        description: 'Pendants d’oreilles en or blanc 18k et émeraudes de Zambie.',
        fullDesc:
          'Création de haute joaillerie mariant deux émeraudes taille poire d’un vert profond et diamants taille poire VVS1.',
        flavorNotes: 'Or Blanc 750 · Émeraudes Zambie 2,8 ct · Diamants VVS1',
      },
      18: {
        description: 'Manchettes d’oreilles architecturales en platine 950 brossé.',
        fullDesc:
          'Design géométrique épuré en platine massif satiné et poli miroir, pensé pour un port confortable sans contrainte.',
        flavorNotes: 'Platine 950 Massif · Finition Satin & Miroir · Port Ergonomique',
      },
      19: {
        description: 'Grande complication phase de lune 42 mm en or rose 18k.',
        fullDesc:
          'Édition réserve dotée d’un disque phase de lune astronomique en aventurine et calendrier perpétuel complet.',
        flavorNotes: 'Or Rose 18k · Phase de Lune Aventurine · Quantième Perpétuel',
      },
      20: {
        description: 'Chevalière diplomate en or 22k et onyx mat sculpté main.',
        fullDesc:
          'Anneau de prestige en or 22 carats à finition satinée accompagné d’un plateau en onyx noir gravé sur mesure.',
        flavorNotes: 'Or 22k 916 · Onyx Mat Sculpté · Édition Atelier',
      },
      21: {
        description: 'Puces d’oreilles en platine et diamants taille Asscher 2,20 ct.',
        fullDesc:
          'Deux diamants de couleur D taille Asscher à gradins profonds montés sur griffes architecturales en platine 950.',
        flavorNotes: 'Platine 950 · Diamants Asscher 2,20 ct · Couleur D-VVS1',
      },
    },
    ar: {
      1: {
        description: 'ساعة كرونوغراف ميكانيكية بالذهب الوردي عيار 18 قيراط.',
        fullDesc:
          'هيكل من الذهب الوردي عيار 18 قيراط بقطر 41 ملم ومينا مكشوفة تكشف عن التروس السويسرية مع حزام جلد التمساح الأسود.',
        flavorNotes: 'ذهب وردي عيار 18 · حركة ميكانيكية مكشوفة · حزام تمساح فاخر',
      },
      2: {
        description: 'ساعة رسمية فاخرة من البلاتين 950 ومينا أوبسيديان داكنة.',
        fullDesc:
          'تصميم معماري من البلاتين 950 المصقول مع مينا كحلية عميقة وعقارب فضية حادة مناسبة للاجتماعات التنفيذية.',
        flavorNotes: 'بلاتين 950 صافي · مينا أوبسيديان · سوار مدمج مصقول',
      },
      3: {
        description: 'خاتم توقيع لرجال الأعمال من الذهب عيار 18 وحجر الأونيكس الأسود.',
        fullDesc:
          'خاتم ثقيل من الذهب الأصفر عيار 18 قيراط مرصع بحجر أونيكس أسود مصقول وإطار من الألماس النقي VVS1.',
        flavorNotes: 'ذهب أصفر عيار 18 · أونيكس أسود · هالة ألماس VVS1',
      },
      4: {
        description: 'خاتم بلاتين فاخر مرصع بألماسة قطع الزمرد.',
        fullDesc:
          'ألماسة مركزية بقطع الزمرد عيار 2.4 قيراط محاطة بأحجار باجيت متدرجة على إطار من البلاتين النقي 950.',
        flavorNotes: 'بلاتين 950 · ألماسة زمرد 2.4 قيراط · ألماس باجيت جانبي',
      },
      5: {
        description: 'أقراط مربعة من الذهب الشمباني عيار 18 وقطع الألماس.',
        fullDesc:
          'زوج من أقراط الألماس المربعة بإطار من الذهب المصقول عيار 18 قيراط وقفل أمان فاخر.',
        flavorNotes: 'ذهب شمباني 18k · ألماس مربع 1.6 قيراط · إغلاق محكم',
      },
      6: {
        description: 'حلقات أذن من البلاتين والذهب الأبيض مرصعة بالياقوت الأسود.',
        fullDesc:
          'حلقات أذن عصرية لرجال الأعمال والمقتنين من البلاتين والذهب الأبيض مرصعة بالتناوب بالياقوت الأسود والألماس الأبيض.',
        flavorNotes: 'بلاتين 950 وذهب أبيض · ياقوت أسود · ألماس نقي',
      },
      7: {
        description: 'ساعة توربيون طائر من التيتانيوم الأسود وتروس الذهب عيار 18.',
        fullDesc:
          'ساعة هيكلية من التيتانيوم الأسود المطلي بتقنية DLC مع توربيون طائر مكشوف وتفاصيل من الذهب عيار 18.',
        flavorNotes: 'تيتانيوم أسود · توربيون طائر · حزام تمساح فاخر',
      },
      8: {
        description: 'ساعة GMT أبدية من الذهب الأصفر 18k ومينا خضراء زمردية.',
        fullDesc:
          'علبة وسوار متكامل من الذهب الأصفر عيار 18 قيراط مع مينا خضراء متلألئة وإطار سيراميك لتتبع منطقتين زمنيتين.',
        flavorNotes: 'ذهب أصفر 18k · مينا زمردية · توقيت GMT مزدوج',
      },
      9: {
        description: 'ساعة توربيون ريغولاتور من الذهب عيار 18 وزجاج ياقوتي.',
        fullDesc:
          'آلية سويسرية يدوية التعبئة باحتياطي طاقة يدوم 96 ساعة وجسور مشطوفة يدوياً من الذهب الخالص.',
        flavorNotes: 'ذهب عيار 18 · احتياطي 96 ساعة · ظهر شفاف',
      },
      10: {
        description: 'ساعة GMT من السيراميك الأسود والتيتانيوم لرجال الأعمال.',
        fullDesc:
          'ساعة مقاومة للخدش تجمع بين السيراميك الأسود المطفأ والتيتانيوم الخفيف مع مؤشر توقيت دولي ذهبي.',
        flavorNotes: 'سيراميك تقني · تيتانيوم درجة 5 · توقيت دولي',
      },
      11: {
        description: 'خاتم تيتانيوم مصقول مع شريط ذهب وردي 18k وألماس أسود.',
        fullDesc:
          'تصميم رجالي حديث من التيتانيوم الداكن يتوسطه شريط من الذهب الوردي عيار 18 مرصع بالألماس الأسود.',
        flavorNotes: 'تيتانيوم داكن · ذهب وردي 18k · ألماس أسود',
      },
      12: {
        description: 'خاتم ملكي من الذهب الأبيض 18k وحجر ياقوت أزرق 3.10 قيراط.',
        fullDesc:
          'ياقوت أزرق ملكي بقطع مثمن محاط بأحجار ألماس باجيت متدرجة على هيكل متين من الذهب الأبيض.',
        flavorNotes: 'ذهب أبيض 18k · ياقوت أزرق ملكي · ألماس باجيت',
      },
      13: {
        description: 'خاتم أبدي من البلاتين الأسود مرصع بالكامل بالألماس.',
        fullDesc:
          'خاتم بلاتين مطلي بالروديوم الأسود مرصع بصف متواصل من الألماس الأبيض النقي عالي البريق.',
        flavorNotes: 'بلاتين أسود · ترصيع ألماس كامل · راحة داخلية',
      },
      14: {
        description: 'خاتم توقيع من الذهب الأصفر 18k وياقوت أحمر بورمي نادر.',
        fullDesc:
          'صياغة يدوية من الذهب الخالص عيار 18 مع حجر ياقوت أحمر طبيعي بقطع الوسادة ولمعان مرآوي.',
        flavorNotes: 'ذهب أصفر 18k · ياقوت أحمر 2.2 قيراط · تشطيب يدوي',
      },
      15: {
        description: 'أقراط فاخرة بالألماس الأسود وإطار الذهب الأصفر والروديوم.',
        fullDesc:
          'أحجار ألماس أسود بقطع الوسادة محاطة بإطار مزدوج من الروديوم الأسود المطفأ والذهب الأصفر عيار 18.',
        flavorNotes: 'ذهب 18k وروديوم · ألماس أسود 2.1 قيراط · قفل لولبي',
      },
      16: {
        description: 'حلقات أذن من الذهب الأصفر 18k مرصعة بألماس باجيت أبيض.',
        fullDesc:
          'تصميم هندسي سميك من الذهب الأصفر عيار 18 مع ترصيع قناتي متصل لأحجار الألماس الباجيت.',
        flavorNotes: 'ذهب أصفر 18k · ألماس باجيت 1.9 قيراط · مفصل مخفي',
      },
      17: {
        description: 'أقراط متدلية من الذهب الأبيض وأحجار الزمرد الزامبي.',
        fullDesc:
          'إبداع مجوهرات راقية يجمع بين الزمرد الأخضر العميق بقطع الكمثرى والألماس الصافي VVS1.',
        flavorNotes: 'ذهب أبيض 750 · زمرد زامبي 2.8 قيراط · ألماس VVS1',
      },
      18: {
        description: 'أقراط كاف معمارية من البلاتين 950 المصقول.',
        fullDesc:
          'تصميم هندسي أنيق من البلاتين الصلب بتشطيب مزدوج يجمع بين البريق المصقول والملمس الحريري.',
        flavorNotes: 'بلاتين 950 صافي · تشطيب مزدوج · تثبيت مريح',
      },
      19: {
        description: 'ساعة أطوار القمر الفاخرة 42 ملم من الذهب الوردي 18k.',
        fullDesc:
          'إصدار خاص بتعقيد فلكي لأطوار القمر على مينا أفينتورين وتقويم دائم متكامل.',
        flavorNotes: 'ذهب وردي 18k · أطوار القمر · تقويم فلكي دائم',
      },
      20: {
        description: 'خاتم الدبلوماسي من الذهب عيار 22 والأونيكس المطفأ.',
        fullDesc:
          'قطعة نادرة من الذهب عيار 22 قيراط مع حجر أونيكس أسود منحوت يدوياً بلمسة حريرية راقية.',
        flavorNotes: 'ذهب عيار 22 · أونيكس مطفأ · إصدار الدار',
      },
      21: {
        description: 'أقراط بلاتين وألماس بقطع آشر النقي عيار 2.20 قيراط.',
        fullDesc:
          'ألماستان نقيتان بدرجة لون D بقطع آشر المعماري المتدرج على قواعد من البلاتين الصافي 950.',
        flavorNotes: 'بلاتين 950 · ألماس آشر 2.20 قيراط · نقاء D-VVS1',
      },
    },
    ary: {
      1: {
        description: 'ماڭانة كرونوغراف سويسرية بالذهب الوردي 18 قيراط.',
        fullDesc:
          'ماڭانة واعرة ديال رجال الأعمال بالذهب الوردي 18k حجم 41mm، كتبان فيها الماكينة من الداخل مع سمطة جلد التمساح.',
        flavorNotes: 'ذهب وردي 18k · ماكينة سويسرية · سمطة جلد التمساح',
      },
      2: {
        description: 'ماڭانة رسمية من البلاتين 950 ومينا كحلة أنيقة.',
        fullDesc:
          'ماڭانة كلاص من البلاتين 950 المصقول، كتلبس فالبيرو والاجتماعات الكبيرة بفضل المينا الغامقة والسوار المدمج.',
        flavorNotes: 'بلاتين 950 · مينا أوبسيديان · سوار بلاتين مصقول',
      },
      3: {
        description: 'خاتم ديال رجال الأعمال بالذهب 18 قيراط وحجر الأونيكس الكحل.',
        fullDesc:
          'خاتم ثقيل ديال الهيبة بالذهب الأصفر 18k، فيه حجر أونيكس كحل فالوسط وداير به الألماس الصافي.',
        flavorNotes: 'ذهب أصفر 18k · أونيكس كحل · ألماس VVS1',
      },
      4: {
        description: 'خاتم بلاتين مرصع بألماسة كبيرة بقطع الزمرد.',
        fullDesc:
          'خاتم ديال الرفاهية بالبلاتين 950 وألماسة حرة عيار 2.4 قيراط مع ألماس باجيت فالجناب.',
        flavorNotes: 'بلاتين 950 · ألماسة زمرد 2.4 قيراط · ألماس باجيت',
      },
      5: {
        description: 'حلقات أذن مربعة بالذهب 18 قيراط والألماس الحر.',
        fullDesc:
          'جوج حلقات ديال الذهب الشمباني 18k مرصعين بألماس مربع ببريق عالي وسدان صحيح.',
        flavorNotes: 'ذهب 18k · ألماس مربع 1.6 قيراط · جودة عالية',
      },
      6: {
        description: 'حلقات أذن بلاتين وذهب أبيض بالياقوت الكحل والألماس.',
        fullDesc:
          'حلقات عصرية كلاص للرجال والنساء من البلاتين 950 مرصعة بالياقوت الكحل والألماس الأبيض.',
        flavorNotes: 'بلاتين 950 وذهب أبيض · ياقوت كحل · ألماس صافي',
      },
      7: {
        description: 'ماڭانة توربيون بالتيتانيوم الكحل والذهب 18k.',
        fullDesc:
          'ماڭانة فاخرة ديال النخبة بالتيتانيوم الكحل والماكينة الذهبية مكشوفة مع سمطة جلد التمساح.',
        flavorNotes: 'تيتانيوم كحل · توربيون طائر · ذهب 18k',
      },
      8: {
        description: 'ماڭانة GMT بالذهب الأصفر 18 قيراط ومينا خضراء زمردية.',
        fullDesc:
          'ماڭانة ذهبية كاملة 18k مع مينا خضراء ملكية و ساعة مزدوجة ديال السفر والأعمال.',
        flavorNotes: 'ذهب أصفر 18k · مينا خضراء · توقيت دولي GMT',
      },
      9: {
        description: 'ماڭانة توربيون ذهبية 18k باحتياطي 96 ساعة.',
        fullDesc:
          'ماڭانة سويسرية متقونة باليد بالذهب 18k وزجاج ياقوت من الجهتين.',
        flavorNotes: 'ذهب 18k · خدمة اليد · 96 ساعة طاقة',
      },
      10: {
        description: 'ماڭانة سيراميك كحل وتيتانيوم ضد الخبش.',
        fullDesc:
          'ماڭانة عملية وأنيقة بالسيراميك الماط والتيتانيوم الخفيف لرجال الأعمال.',
        flavorNotes: 'سيراميك تقني · تيتانيوم · GMT دولي',
      },
      11: {
        description: 'خاتم تيتانيوم مع خط ذهب وردي 18k وألماس كحل.',
        fullDesc:
          'خاتم رجالي عصري بالتيتانيوم الداكن والذهب الوردي مرصع بالألماس الكحل.',
        flavorNotes: 'تيتانيوم · ذهب وردي 18k · ألماس كحل',
      },
      12: {
        description: 'خاتم ذهب أبيض 18k بحجرة ياقوت أزرق ملكي 3.10 قيراط.',
        fullDesc:
          'خاتم فخم بالذهب الأبيض والياقوت الأزرق الكبير مع ألماس باجيت فالجناب.',
        flavorNotes: 'ذهب أبيض 18k · ياقوت أزرق · ألماس باجيت',
      },
      13: {
        description: 'خاتم بلاتين كحل داير كامل بالألماس الحر.',
        fullDesc:
          'خاتم عصري بالبلاتين الأسود مرصع كامل بالألماس الأبيض الصافي.',
        flavorNotes: 'بلاتين أسود · ألماس كامل · مريح فالأصبع',
      },
      14: {
        description: 'خاتم ذهب أصفر 18k مع حجرة روبي حمر نادر.',
        fullDesc:
          'خاتم ثقيل بالذهب الخالص 18k وحجرة روبي حمراء طبيعية بتصميم كلاسيكي رفيع.',
        flavorNotes: 'ذهب أصفر 18k · روبي طبيعي · صياغة يدوية',
      },
      15: {
        description: 'حلقات أذن بالألماس الكحل والذهب الأصفر 18k.',
        fullDesc:
          'حلقات مربعة للأذن بالألماس الكحل وإطار بالذهب 18k والروديوم الماط.',
        flavorNotes: 'ذهب 18k · ألماس كحل 2.1 قيراط · سدان بالفيس',
      },
      16: {
        description: 'حلقات أذن ذهب أصفر 18k مرصعين بألماس باجيت.',
        fullDesc:
          'حلقات هندسية بالذهب الأصفر 18k مرصعين بصف متصل ديال ألماس باجيت أبيض.',
        flavorNotes: 'ذهب أصفر 18k · ألماس باجيت · لمعة عالية',
      },
      17: {
        description: 'حلقات متدلية بالذهب الأبيض والزمرد الأخضر.',
        fullDesc:
          'حلقات فاخرة بالذهب الأبيض وأحجار الزمرد الزامبي مع الألماس الحر.',
        flavorNotes: 'ذهب أبيض 750 · زمرد أخضر · ألماس VVS1',
      },
      18: {
        description: 'حلقات كاف بالبلاتين 950 المصقول.',
        fullDesc:
          'تصميم هندسي أنيق بالبلاتين الصافي كيتلبس بسهولة وبأناقة.',
        flavorNotes: 'بلاتين 950 · تشطيب مزدوج · مريح',
      },
      19: {
        description: 'ماڭانة أطوار القمر 42mm بالذهب الوردي 18k.',
        fullDesc:
          'إصدار خاص فيه حساب القمر والتاريخ الأبدي بالذهب الوردي الخالص.',
        flavorNotes: 'ذهب وردي 18k · أطوار القمر · إصدار خاص',
      },
      20: {
        description: 'خاتم الدبلوماسي ذهب 22k وأونيكس كحل مطفأ.',
        fullDesc:
          'خاتم عالي العيار بالذهب 22 قيراط مع أونيكس كحل منحوت باليد.',
        flavorNotes: 'ذهب 22k · أونيكس ماط · صياغة الدار',
      },
      21: {
        description: 'حلقات بلاتين وألماس آشر صافي 2.20 قيراط.',
        fullDesc:
          'جوج حلقات بلاتين 950 بألماس حر درجة D بقطع آشر الفاخر.',
        flavorNotes: 'بلاتين 950 · ألماس آشر 2.20 قيراط · درجة D',
      },
    },
  };

  const DEFAULT_PRODUCTS = [
    {
      id: 1,
      name: 'Aurelia Royal Chronograph',
      category: 'Watches',
      price: 65000,
      metalPurity: '18k Rose Gold 750',
      calibreOrStone: 'Calibre AV-01 Skeleton',
      dimensions: '41 mm Case · 11.4 mm',
      weight: '142 g',
      certification: 'Swiss COSC Chronometer',
      glowRgb: '217, 155, 102',
      btnTextColor: '#09090b',
      image: 'assets/images/watch-chronograph-gold.jpg',
      description: 'Openworked 18k rose gold mechanical chronograph for executive boardrooms.',
      fullDesc:
        'Openworked mechanical chronograph housed in hand-brushed 18k rose gold (41 mm) with column-wheel complication, 72-hour reserve, and black alligator leather strap.',
      flavorNotes: '18k Rose Gold 750 · Skeleton Calibre AV-01 · Alligator Strap',
    },
    {
      id: 2,
      name: 'Vanguard Platinum Dress',
      category: 'Watches',
      price: 48000,
      metalPurity: '950 Solid Platinum',
      calibreOrStone: 'Calibre AV-09 Automatic',
      dimensions: '40 mm Case · 8.9 mm',
      weight: '168 g',
      certification: 'Geneva Seal Hallmark',
      glowRgb: '203, 213, 225',
      btnTextColor: '#09090b',
      image: 'assets/images/watch-platinum-dress.jpg',
      description: 'Ultra-thin 950 platinum automatic dress watch with midnight obsidian dial.',
      fullDesc:
        'Precision 950 platinum integrated timepiece with deep obsidian sunburst dial, hand-applied rhodium markers, and silent micro-rotor winding.',
      flavorNotes: '950 Platinum · Midnight Sunburst Dial · Integrated Bracelet',
    },
    {
      id: 3,
      name: 'Sovereign Onyx Signet',
      category: 'Rings',
      price: 18500,
      metalPurity: '18k Yellow Gold 750',
      calibreOrStone: 'Black Onyx & VVS1 Halo',
      dimensions: 'Size 58–66 · 14 mm Face',
      weight: '22.5 g',
      certification: 'Maison 750 Stamp',
      glowRgb: '212, 175, 55',
      btnTextColor: '#09090b',
      image: 'assets/images/ring-onyx-signet.jpg',
      description: 'Heavy 18k gold executive signet ring inlaid with beveled black onyx.',
      fullDesc:
        'Hand-forged 18k yellow gold gentleman signet ring centered with a custom-beveled black onyx tablet and discreet VVS1 micro-pavé diamond border.',
      flavorNotes: '18k Gold 750 · Beveled Black Onyx · VVS1 Diamond Halo',
    },
    {
      id: 4,
      name: 'Imperial Emerald-Cut Band',
      category: 'Rings',
      price: 32000,
      metalPurity: '950 Platinum',
      calibreOrStone: '2.40 ct Emerald Diamond',
      dimensions: '2.40 ct Center + 0.65 ct Baguettes',
      weight: '14.8 g',
      certification: 'GIA Dossier Included',
      glowRgb: '229, 231, 235',
      btnTextColor: '#09090b',
      image: 'assets/images/ring-emerald-platinum.jpg',
      description: 'Bespoke platinum ring featuring a step-cut emerald diamond & baguettes.',
      fullDesc:
        'Architectural 950 platinum ring crowned by a 2.40-carat D-color VVS1 emerald-cut diamond flanked by stepped tapered baguette shoulders.',
      flavorNotes: '950 Platinum · 2.40 ct Emerald Diamond · Tapered Baguettes',
    },
    {
      id: 5,
      name: 'Solstice Diamond Studs',
      category: 'Earrings',
      price: 14500,
      metalPurity: '18k Champagne Gold',
      calibreOrStone: '1.60 ct Princess Diamonds',
      dimensions: '7.5 mm Square Bezel',
      weight: '6.2 g (Pair)',
      certification: 'GIA Twin Certificates',
      glowRgb: '230, 194, 122',
      btnTextColor: '#09090b',
      image: 'assets/images/earrings-champagne-studs.jpg',
      description: 'Architectural 18k champagne gold square bezel diamond stud earrings.',
      fullDesc:
        'Matched pair of E-VVS1 princess-cut diamonds set in satin-brushed 18k champagne gold architectural bezels with locking screw-back posts.',
      flavorNotes: '18k Champagne Gold · 1.60 ct Princess Diamonds · Satin Bezel',
    },
    {
      id: 6,
      name: 'Nocturne Sapphire Hoops',
      category: 'Earrings',
      price: 16800,
      metalPurity: 'PT950 & 18k White Gold',
      calibreOrStone: 'Black Sapphires & Diamonds',
      dimensions: '15 mm Diameter · 3.8 mm',
      weight: '9.4 g (Pair)',
      certification: 'Maison Assay Certificate',
      glowRgb: '125, 168, 214',
      btnTextColor: '#09090b',
      image: 'assets/images/earrings-sapphire-hoops.jpg',
      description: 'Platinum & white gold huggie hoops set with black sapphires and diamonds.',
      fullDesc:
        'Precision hinged huggie hoop earrings crafted in 950 platinum and 18k white gold, channel-set with alternating black sapphires and brilliant white diamonds.',
      flavorNotes: 'PT950 & White Gold · Black Sapphires · Brilliant Diamonds',
    },
    {
      id: 7,
      name: 'Obsidian Flying Tourbillon',
      category: 'Watches',
      price: 128000,
      metalPurity: 'Black DLC Titanium & 18k Gold',
      calibreOrStone: 'Calibre AV-T1 Tourbillon',
      dimensions: '42 mm Case · 10.6 mm',
      weight: '94 g',
      certification: 'Geneva Chronometer',
      glowRgb: '217, 155, 102',
      btnTextColor: '#09090b',
      image: 'assets/images/watch-tourbillon-black.jpg',
      description: 'Black DLC titanium flying tourbillon with exposed 18k gold skeleton bridges.',
      fullDesc:
        'Avant-garde haute horlogerie timepiece housed in matte black DLC titanium with hand-beveled 18k gold gears and a free-sprung flying tourbillon cage at 6 o’clock.',
      flavorNotes: 'Black DLC Titanium · 18k Gold Gears · Flying Tourbillon',
    },
    {
      id: 8,
      name: 'Monarch Emerald GMT Perpetual',
      category: 'Watches',
      price: 74500,
      metalPurity: '18k Yellow Gold 750',
      calibreOrStone: 'Calibre AV-GMT Dual Zone',
      dimensions: '40 mm Case · Oyster Link',
      weight: '189 g',
      certification: 'Swiss Master Chronometer',
      glowRgb: '52, 211, 153',
      btnTextColor: '#09090b',
      image: 'assets/images/watch-gmt-emerald.jpg',
      description: 'Solid 18k yellow gold GMT watch with deep emerald sunburst dial.',
      fullDesc:
        'Brushed and polished 18k yellow gold case and bracelet paired with an emerald-green ceramic 24-hour bezel and independent jumping local-hour hand.',
      flavorNotes: '18k Yellow Gold · Emerald Sunburst Dial · Ceramic GMT Bezel',
    },
    {
      id: 9,
      name: 'Kronos Tourbillon Régulateur',
      category: 'Watches',
      price: 112000,
      metalPurity: '18k Rose Gold 750',
      calibreOrStone: 'Manual Calibre 96H',
      dimensions: '41.5 mm Case · Box Sapphire',
      weight: '152 g',
      certification: 'Poinçon de Genève',
      glowRgb: '212, 175, 55',
      btnTextColor: '#09090b',
      image: 'assets/images/watch-tourbillon-gold.jpg',
      description: 'Hand-wound 18k gold regulator tourbillon with 96-hour power reserve.',
      fullDesc:
        'Classical regulator layout featuring twin barrels, mirror-polished tourbillon bridge, and an exhibition sapphire caseback revealing Côtes de Genève finishing.',
      flavorNotes: '18k Polished Gold · 96h Twin-Barrel · Hand-Beveled Bridges',
    },
    {
      id: 10,
      name: 'Aero Ceramic Dual-Time',
      category: 'Watches',
      price: 56000,
      metalPurity: 'Matte Ceramic & Grade 5 Ti',
      calibreOrStone: 'Calibre AV-324 Automatic',
      dimensions: '40 mm Case · 100 m Rated',
      weight: '118 g',
      certification: 'Swiss COSC Certified',
      glowRgb: '203, 213, 225',
      btnTextColor: '#09090b',
      image: 'assets/images/watch-ceramic-gmt.jpg',
      description: 'Scratch-proof matte black ceramic & titanium executive traveler watch.',
      fullDesc:
        'Built for international aviation and executive travel, pairing high-density black zirconium ceramic with Grade 5 titanium links and luminous indices.',
      flavorNotes: 'Black Ceramic · Grade 5 Titanium · Dual-Time GMT',
    },
    {
      id: 11,
      name: 'Valmont Titanium Rose Band',
      category: 'Rings',
      price: 15900,
      metalPurity: 'Grade 5 Titanium & 18k Rose Gold',
      calibreOrStone: '0.90 ct Flush Black Diamonds',
      dimensions: '8 mm Comfort Bevel',
      weight: '11.4 g',
      certification: 'Maison 750 Assay',
      glowRgb: '217, 155, 102',
      btnTextColor: '#09090b',
      image: 'assets/images/ring-titanium-rosegold.jpg',
      description: 'Brushed dark titanium band inlaid with 18k rose gold & black diamonds.',
      fullDesc:
        'Precision-milled titanium executive band featuring a satin 18k rose gold central channel flush-set with twelve natural round black diamonds.',
      flavorNotes: 'Brushed Titanium · 18k Rose Gold Inlay · Black Diamonds',
    },
    {
      id: 12,
      name: 'Czar Royal Sapphire Ring',
      category: 'Rings',
      price: 41500,
      metalPurity: '18k White Gold 750',
      calibreOrStone: '3.10 ct Ceylon Royal Sapphire',
      dimensions: '3.10 ct Octagon + Baguettes',
      weight: '16.2 g',
      certification: 'SSEF & GIA Certified',
      glowRgb: '96, 165, 250',
      btnTextColor: '#09090b',
      image: 'assets/images/ring-sapphire-cushion.jpg',
      description: '18k white gold ring crowned with a 3.10 ct royal blue octagon sapphire.',
      fullDesc:
        'Collector-grade unheated Ceylon royal sapphire framed by six custom-cut tapered baguette diamonds on a heavy-walled 18k white gold gallery.',
      flavorNotes: '18k White Gold · 3.10 ct Royal Sapphire · Baguette Diamonds',
    },
    {
      id: 13,
      name: 'Elysium Black-Rhodium Eternity',
      category: 'Rings',
      price: 22800,
      metalPurity: 'Black Rhodium & PT950',
      calibreOrStone: '1.85 ct Full Pavé Diamonds',
      dimensions: '6.5 mm Full Eternity',
      weight: '13.6 g',
      certification: 'Maison Platinum Hallmark',
      glowRgb: '203, 213, 225',
      btnTextColor: '#09090b',
      image: 'assets/images/ring-blackband-diamond.jpg',
      description: 'Black rhodium-plated platinum band channel-set with full-circle diamonds.',
      fullDesc:
        'Sleek architectural silhouette in ruthenium-blackened 950 platinum inlaid with an unbroken 360-degree row of E-VVS1 brilliant diamonds.',
      flavorNotes: 'Black Rhodium PT950 · 360° Diamond Pavé · Comfort Court',
    },
    {
      id: 14,
      name: 'Cardinal Ruby Sovereign Crest',
      category: 'Rings',
      price: 29400,
      metalPurity: '18k Yellow Gold 750',
      calibreOrStone: '2.20 ct Burmese Ruby',
      dimensions: 'Size 58–65 · 13 mm Crest',
      weight: '21.0 g',
      certification: 'Gübelin Origin Report',
      glowRgb: '225, 29, 72',
      btnTextColor: '#ffffff',
      image: 'assets/images/ring-ruby-gold.jpg',
      description: 'Hand-carved 18k yellow gold sovereign ring set with a crimson ruby.',
      fullDesc:
        'Opulent 18k yellow gold crest ring anchoring an antique cushion-cut pigeon-blood ruby bordered by crisp architectural gold chamfers.',
      flavorNotes: '18k Yellow Gold · 2.20 ct Burmese Ruby · Mirror Bevel',
    },
    {
      id: 15,
      name: 'Eclipse Black Diamond Studs',
      category: 'Earrings',
      price: 17200,
      metalPurity: '18k Gold & Matte Black Rhodium',
      calibreOrStone: '2.10 ct Cushion Black Diamonds',
      dimensions: '8.2 mm Cushion Frame',
      weight: '7.1 g (Pair)',
      certification: 'Maison Assay Certificate',
      glowRgb: '212, 175, 55',
      btnTextColor: '#09090b',
      image: 'assets/images/earrings-black-diamond-studs.jpg',
      description: 'Cushion-cut black diamond studs in hammered 18k gold & black rhodium.',
      fullDesc:
        'Matched pair of rose-faceted cushion black diamonds framed by matte black rhodium inner collars and hand-textured 18k yellow gold outer bezels.',
      flavorNotes: '18k Hammered Gold · Matte Black Rhodium · 2.10 ct Black Diamonds',
    },
    {
      id: 16,
      name: 'Aurelia Baguette Gold Hoops',
      category: 'Earrings',
      price: 21600,
      metalPurity: '18k Yellow Gold 750',
      calibreOrStone: '1.90 ct Baguette Diamonds',
      dimensions: '16 mm Faceted Hoop',
      weight: '10.8 g (Pair)',
      certification: 'GIA Diamond Dossier',
      glowRgb: '230, 194, 122',
      btnTextColor: '#09090b',
      image: 'assets/images/earrings-gold-baguette-hoops.jpg',
      description: 'Sculptural faceted 18k yellow gold hoops channel-set with baguettes.',
      fullDesc:
        'Octagonal beveled 18k yellow gold huggie hoops precision channel-set with eighteen step-cut white baguette diamonds and seamless snap hinge.',
      flavorNotes: '18k Yellow Gold · 1.90 ct Baguette Diamonds · Snap Hinge',
    },
    {
      id: 17,
      name: 'Verdant Emerald Drop Earrings',
      category: 'Earrings',
      price: 36500,
      metalPurity: '18k White Gold 750',
      calibreOrStone: '2.80 ct Zambian Emeralds',
      dimensions: '22 mm Drop · Pear Cut',
      weight: '8.9 g (Pair)',
      certification: 'SSEF Emerald Report',
      glowRgb: '52, 211, 153',
      btnTextColor: '#09090b',
      image: 'assets/images/earrings-emerald-drops.jpg',
      description: 'High-jewelry 18k white gold drops set with Zambian pear emeralds.',
      fullDesc:
        'Luminous pair of vivid green Zambian pear-cut emeralds suspended beneath VVS1 marquise and brilliant diamond clusters in articulated white gold.',
      flavorNotes: '18k White Gold · 2.80 ct Zambian Emeralds · VVS1 Diamonds',
    },
    {
      id: 18,
      name: 'Bastion Platinum Ear Cuffs',
      category: 'Earrings',
      price: 13400,
      metalPurity: '950 Solid Platinum',
      calibreOrStone: 'Dual-Finish Architectural Metal',
      dimensions: '14 mm Architectural Cuff',
      weight: '11.2 g (Pair)',
      certification: 'PT950 Swiss Stamp',
      glowRgb: '203, 213, 225',
      btnTextColor: '#09090b',
      image: 'assets/images/earrings-platinum-cuffs.jpg',
      description: 'Minimalist brushed & mirror-polished 950 platinum executive ear cuffs.',
      fullDesc:
        'Sculpted from solid 950 platinum bar stock with crisp chamfered facets and tension-calibrated comfort clasp for effortless boardroom-to-evening wear.',
      flavorNotes: '950 Solid Platinum · Satin & Mirror Facets · Tension Clasp',
    },
    {
      id: 19,
      name: 'Geneva Perpetual Moonphase',
      category: 'Watches',
      price: 89000,
      metalPurity: '18k Rose Gold 750',
      calibreOrStone: 'Calibre AV-MP Perpetual',
      dimensions: '42 mm Case · Aventurine Dial',
      weight: '148 g',
      certification: 'Geneva Master Seal',
      glowRgb: '217, 155, 102',
      btnTextColor: '#09090b',
      image: 'assets/images/watch-chronograph-gold.jpg',
      description: 'Limited-edition 18k rose gold perpetual calendar & astronomical moonphase.',
      fullDesc:
        'Collector reserve timepiece combining an astronomical 122-year moonphase indicator, perpetual leap-year calendar, and hand-stitched alligator leather.',
      flavorNotes: '18k Rose Gold · Perpetual Calendar · Moonphase Reserve',
    },
    {
      id: 20,
      name: 'Diplomat 22k Matte Onyx Signet',
      category: 'Rings',
      price: 24500,
      metalPurity: '22k Satin Gold 916',
      calibreOrStone: 'Hand-Carved Matte Onyx',
      dimensions: 'Size 59–66 · 15 mm Crest',
      weight: '26.4 g',
      certification: 'Maison 916 Assay',
      glowRgb: '212, 175, 55',
      btnTextColor: '#09090b',
      image: 'assets/images/ring-onyx-signet.jpg',
      description: 'High-karat 22k satin gold signet ring with carved matte black onyx.',
      fullDesc:
        'Commissioned in rich 22k gold with an understated matte onyx seal and bespoke inner-shank serial engraving for private guild members.',
      flavorNotes: '22k Gold 916 · Carved Matte Onyx · Numbered Edition',
    },
    {
      id: 21,
      name: 'Lumière Asscher Diamond Studs',
      category: 'Earrings',
      price: 26900,
      metalPurity: '950 Solid Platinum',
      calibreOrStone: '2.20 ct D-VVS1 Asscher',
      dimensions: '7.8 mm Step-Cut Square',
      weight: '6.8 g (Pair)',
      certification: 'GIA Triple-EX Dossier',
      glowRgb: '229, 231, 235',
      btnTextColor: '#09090b',
      image: 'assets/images/earrings-champagne-studs.jpg',
      description: 'Matched 2.20 ct D-color Asscher-cut diamond studs in 950 platinum.',
      fullDesc:
        'Hall-of-mirrors Asscher-cut diamonds graded D-VVS1 mounted low-profile in hand-forged 950 platinum four-prong galleries.',
      flavorNotes: '950 Platinum · 2.20 ct Asscher Diamonds · D-VVS1 Grade',
    },
  ];

  /* ------------------------------------------------------------------------
     2. STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentLang = loadLanguage();
  let products = loadProducts();
  let cart = loadJson(STORAGE_KEY_CART, []);
  let orders = loadJson(STORAGE_KEY_ORDERS, []);
  let users = loadJson(STORAGE_KEY_USERS, []);
  let currentSession = loadJson(STORAGE_KEY_SESSION, null);

  let activeHeroId = products[0] ? products[0].id : 1;
  let activeGlowRgb = products[0] ? products[0].glowRgb : '217, 155, 102';
  let modalProductId = null;
  let modalPackSize = 1;
  let modalQty = 1;
  let authMode = 'login';
  let selectedPaymentMethod = 'cod';

  const el = {
    preloader: document.getElementById('claw-preloader'),
    header: document.getElementById('site-header'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    mobileNavPanel: document.getElementById('mobile-nav-panel'),
    langSelect: document.getElementById('langSelect'),
    cartBtn: document.getElementById('cartBtn'),
    cartCount: document.getElementById('cartCount'),

    // Navbar Auth & Admin
    adminNavBtn: document.getElementById('adminNavBtn'),
    loginNavBtn: document.getElementById('loginNavBtn'),
    registerNavBtn: document.getElementById('registerNavBtn'),
    logoutNavBtn: document.getElementById('logoutNavBtn'),
    authNavGuest: document.getElementById('authNavGuest'),
    authNavUser: document.getElementById('authNavUser'),
    authUserName: document.getElementById('authUserName'),
    mobileAdminBtn: document.getElementById('mobileAdminBtn'),
    mobileLoginBtn: document.getElementById('mobileLoginBtn'),
    mobileRegisterBtn: document.getElementById('mobileRegisterBtn'),
    mobileLogoutBtn: document.getElementById('mobileLogoutBtn'),
    mobileAuthGuest: document.getElementById('mobileAuthGuest'),
    mobileAuthUser: document.getElementById('mobileAuthUser'),
    mobileAuthUserName: document.getElementById('mobileAuthUserName'),

    // Hero
    heroSection: document.getElementById('home'),
    heroStickyViewport: document.getElementById('hero-sticky-viewport'),
    heroIntroHeader: document.getElementById('hero-intro-header'),
    heroCanCorridor: document.getElementById('hero-can-corridor'),
    heroCanRig: document.getElementById('hero-can-3d-rig'),
    heroCanCard: document.getElementById('hero-can-card'),
    heroCanImg: document.getElementById('hero-can-image'),
    heroCanvas: document.getElementById('hero-particles'),
    showcasePanel: document.getElementById('showcase-panel'),
    showcaseMeta: document.getElementById('showcase-meta'),
    showcaseTitle: document.getElementById('showcase-title'),
    showcaseDesc: document.getElementById('showcase-desc'),
    showcaseNotes: document.getElementById('showcase-notes'),
    showcasePrice: document.getElementById('showcase-price'),
    showcaseAddBtn: document.getElementById('showcase-add-btn'),
    heroInspectBtn: document.getElementById('hero-inspect-btn'),
    heroFlavorSwitcher: document.querySelector('.hero-flavor-switcher'),

    // Catalog
    searchInput: document.getElementById('searchInput'),
    categoryFilter: document.getElementById('categoryFilter'),
    sortFilter: document.getElementById('sortFilter'),
    catalogCount: document.getElementById('catalogCount'),
    resetFiltersBtn: document.getElementById('resetFiltersBtn'),
    productsContainer: document.getElementById('productsContainer'),

    // Product Modal
    productModal: document.getElementById('product-modal'),
    closeModalBtn: document.getElementById('close-product-modal'),
    modalMainImg: document.getElementById('modal-main-img'),
    modalNutritionView: document.getElementById('modal-nutrition-view'),
    modalNutritionList: document.getElementById('modal-nutrition-list'),
    modalThumbBtns: document.querySelectorAll('.thumb-btn'),
    modalMeta: document.getElementById('modal-product-meta'),
    modalTitle: document.getElementById('modal-product-title'),
    modalDesc: document.getElementById('modal-product-desc'),
    modalNotes: document.getElementById('modal-product-notes'),
    modalPackBtns: document.querySelectorAll('.pack-btn'),
    modalPrice: document.getElementById('modal-product-price'),
    modalQtyMinus: document.getElementById('modal-qty-minus'),
    modalQtyPlus: document.getElementById('modal-qty-plus'),
    modalQtyValue: document.getElementById('modal-qty-value'),
    modalAddCartBtn: document.getElementById('modal-add-cart-btn'),

    // Cart Sidebar & Checkout
    cartOverlay: document.getElementById('cartOverlay'),
    cartSidebar: document.getElementById('cartSidebar'),
    closeCart: document.getElementById('closeCart'),
    drawerTitle: document.getElementById('drawer-title'),
    drawerSubtitle: document.getElementById('drawer-subtitle'),
    cartItemsView: document.getElementById('cartItemsView'),
    checkoutView: document.getElementById('checkoutView'),
    orderConfirmView: document.getElementById('orderConfirmView'),
    cartItems: document.getElementById('cartItems'),
    cartFooter: document.getElementById('cartFooter'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    backToCartBtn: document.getElementById('backToCartBtn'),
    checkoutForm: document.getElementById('checkoutForm'),
    customerName: document.getElementById('customerName'),
    customerPhone: document.getElementById('customerPhone'),
    customerCity: document.getElementById('customerCity'),
    customerAddress: document.getElementById('customerAddress'),
    errorName: document.getElementById('errorName'),
    errorPhone: document.getElementById('errorPhone'),
    errorCity: document.getElementById('errorCity'),
    errorAddress: document.getElementById('errorAddress'),
    paymentOptionBtns: document.querySelectorAll('.payment-option-btn'),
    paymentMethodInput: document.getElementById('paymentMethodInput'),
    bankPaymentFields: document.getElementById('bankPaymentFields'),
    bankName: document.getElementById('bankName'),
    bankHolderName: document.getElementById('bankHolderName'),
    bankReference: document.getElementById('bankReference'),
    errorBankName: document.getElementById('errorBankName'),
    errorBankHolder: document.getElementById('errorBankHolder'),
    errorBankRef: document.getElementById('errorBankRef'),
    checkoutTotalLabel: document.getElementById('checkoutTotalLabel'),
    checkoutTotalAmount: document.getElementById('checkoutTotalAmount'),
    checkoutDisclosure: document.getElementById('checkoutDisclosure'),
    confirmRef: document.getElementById('confirmRef'),
    confirmCopy: document.getElementById('confirmCopy'),
    confirmDetails: document.getElementById('confirmDetails'),
    continueShoppingBtn: document.getElementById('continueShoppingBtn'),
    toastContainer: document.getElementById('toastContainer'),

    // Auth Modal
    authModal: document.getElementById('auth-modal'),
    closeAuthModal: document.getElementById('close-auth-modal'),
    authModalTitle: document.getElementById('auth-modal-title'),
    authTabLogin: document.getElementById('authTabLogin'),
    authTabRegister: document.getElementById('authTabRegister'),
    authForm: document.getElementById('authForm'),
    authNameGroup: document.getElementById('authNameGroup'),
    authFullName: document.getElementById('authFullName'),
    authEmail: document.getElementById('authEmail'),
    authPassword: document.getElementById('authPassword'),
    errorAuthName: document.getElementById('errorAuthName'),
    errorAuthEmail: document.getElementById('errorAuthEmail'),
    errorAuthPassword: document.getElementById('errorAuthPassword'),
    authFormError: document.getElementById('authFormError'),
    authSubmitBtn: document.getElementById('authSubmitBtn'),

    // Admin Modal
    adminModal: document.getElementById('admin-modal'),
    closeAdminModal: document.getElementById('close-admin-modal'),
    adminStatProducts: document.getElementById('adminStatProducts'),
    adminStatOrders: document.getElementById('adminStatOrders'),
    adminStatUsers: document.getElementById('adminStatUsers'),
    adminTabBtns: document.querySelectorAll('[data-admin-tab]'),
    adminPanelProducts: document.getElementById('adminPanelProducts'),
    adminPanelOrders: document.getElementById('adminPanelOrders'),
    adminPanelUsers: document.getElementById('adminPanelUsers'),
    adminProductForm: document.getElementById('adminProductForm'),
    adminProductFormTitle: document.getElementById('adminProductFormTitle'),
    adminCancelEditBtn: document.getElementById('adminCancelEditBtn'),
    adminEditProductId: document.getElementById('adminEditProductId'),
    adminProdName: document.getElementById('adminProdName'),
    adminProdCategory: document.getElementById('adminProdCategory'),
    adminProdPrice: document.getElementById('adminProdPrice'),
    adminProdImage: document.getElementById('adminProdImage'),
    adminProdGlow: document.getElementById('adminProdGlow'),
    adminProdDesc: document.getElementById('adminProdDesc'),
    adminProductError: document.getElementById('adminProductError'),
    adminProductsList: document.getElementById('adminProductsList'),
    adminResetCatalogBtn: document.getElementById('adminResetCatalogBtn'),
    adminOrdersList: document.getElementById('adminOrdersList'),
    adminClearOrdersBtn: document.getElementById('adminClearOrdersBtn'),
    adminUsersList: document.getElementById('adminUsersList'),
  };

  /* ------------------------------------------------------------------------
     3. TRANSLATION, UTILITIES & STORAGE HELPERS
     ------------------------------------------------------------------------ */
  function loadLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      return saved && I18N[saved] ? saved : 'en';
    } catch {
      return 'en';
    }
  }

  function t(key, vars = {}) {
    const dict = I18N[currentLang] || I18N.en;
    let str = dict[key] ?? I18N.en[key] ?? key;
    Object.keys(vars).forEach((k) => {
      str = str.replace(`{${k}}`, String(vars[k]));
    });
    return str;
  }

  function getCategoryLabel(category) {
    if (category === 'Watches') return t('catWatches');
    if (category === 'Rings') return t('catRings');
    if (category === 'Earrings') return t('catEarrings');
    return category;
  }

  function getProductText(product) {
    const localized = PRODUCT_I18N[currentLang] && PRODUCT_I18N[currentLang][product.id];
    return {
      description: localized ? localized.description : product.description,
      fullDesc: localized ? localized.fullDesc : product.fullDesc || product.description,
      flavorNotes: localized ? localized.flavorNotes : product.flavorNotes || product.description,
    };
  }

  function applyLanguage(lang, announce = false) {
    currentLang = I18N[lang] ? lang : 'en';
    try {
      localStorage.setItem(STORAGE_KEY_LANG, currentLang);
    } catch {
      // Ignore storage error
    }

    const isRtl = currentLang === 'ar' || currentLang === 'ary';
    document.documentElement.lang = currentLang === 'ary' ? 'ar' : currentLang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    if (el.langSelect) el.langSelect.value = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      if (key) node.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
      const key = node.dataset.i18nPlaceholder;
      if (key) node.setAttribute('placeholder', t(key));
    });

    setAuthMode(authMode);
    setPaymentMethod(selectedPaymentMethod);
    updateCartViewHeaders();
    switchHeroCan(activeHeroId, false);
    filterAndSortProducts();
    displayCart();
    renderAdminDashboard();

    if (modalProductId && !el.productModal.hidden) {
      openProductModal(modalProductId);
    }
    if (announce) {
      showNotification(t('toastLang'));
    }
  }

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function smoothstep(edge0, edge1, x) {
    const k = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return k * k * (3 - 2 * k);
  }

  function formatMad(value) {
    return `${Number(value).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })} MAD`;
  }

  function getPackUnitPrice(basePrice, packSize) {
    const pack = PACK_MULTIPLIERS[packSize] || PACK_MULTIPLIERS[1];
    return Math.round(basePrice * packSize * (1 - pack.discount) * 100) / 100;
  }

  function findProduct(id) {
    return products.find((p) => p.id === Number(id)) || null;
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadProducts() {
    const saved = loadJson(STORAGE_KEY_PRODUCTS, null);
    if (Array.isArray(saved) && saved.length > 0) {
      return saved;
    }
    return DEFAULT_PRODUCTS.map((p) => ({ ...p }));
  }

  function encodeSecret(str) {
    try {
      return window.btoa(unescape(encodeURIComponent(`av:${str}`)));
    } catch {
      return `av:${str}`;
    }
  }

  function syncBodyScrollLock() {
    const anyModalOpen =
      !el.productModal.hidden || !el.authModal.hidden || !el.adminModal.hidden;
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
  }

  function showNotification(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    el.toastContainer.appendChild(toast);

    window.setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
      window.setTimeout(() => toast.remove(), 200);
    }, 2400);
  }

  /* ------------------------------------------------------------------------
     4. PRELOADER, SCROLL STORYTELLING & 3D MOUSE INTERACTION
     ------------------------------------------------------------------------ */
  function initPreloader() {
    if (!el.preloader) return;
    if (prefersReducedMotion) {
      el.preloader.classList.add('is-done');
      return;
    }
    window.setTimeout(() => el.preloader.classList.add('is-done'), 1050);
  }

  function initScrollStorytelling() {
    if (!el.heroSection || !el.heroCanCorridor) return;
    let rafPending = false;

    function updateStage() {
      rafPending = false;
      const isDesktop = window.innerWidth > 900 && !prefersReducedMotion;

      if (!isDesktop) {
        const mobileProgress = clamp(window.scrollY / 500, 0, 1);
        el.heroCanRig.style.setProperty('--scroll-ry', `${(mobileProgress * 28).toFixed(2)}deg`);
        el.heroCanRig.style.setProperty('--scroll-rx', '0deg');
        return;
      }

      const rect = el.heroSection.getBoundingClientRect();
      const scrollable = Math.max(1, el.heroSection.offsetHeight - window.innerHeight);
      const progress = clamp(-rect.top / scrollable, 0, 1);

      const travel = smoothstep(0, 0.78, progress);
      const canTxVw = -21.5 * travel;
      const canTyPx = -46 * travel;
      const canScale = 1 + 0.16 * travel;
      const scrollRotateY = 360 * travel;
      const scrollRotateX = Math.sin(travel * Math.PI) * 7;

      const introFade = 1 - smoothstep(0.04, 0.42, progress);
      const introTy = -36 * smoothstep(0, 0.45, progress);

      const showcaseReveal = smoothstep(0.28, 0.72, progress);
      const showcaseTx = 48 * (1 - showcaseReveal);

      el.heroCanCorridor.style.setProperty('--can-tx', `${canTxVw.toFixed(3)}vw`);
      el.heroCanCorridor.style.setProperty('--can-ty', `${canTyPx.toFixed(2)}px`);
      el.heroCanCorridor.style.setProperty('--can-scale', canScale.toFixed(4));

      el.heroCanRig.style.setProperty('--scroll-ry', `${scrollRotateY.toFixed(2)}deg`);
      el.heroCanRig.style.setProperty('--scroll-rx', `${scrollRotateX.toFixed(2)}deg`);

      el.heroIntroHeader.style.setProperty('--intro-opacity', introFade.toFixed(3));
      el.heroIntroHeader.style.setProperty('--intro-ty', `${introTy.toFixed(2)}px`);

      el.showcasePanel.style.setProperty('--showcase-opacity', showcaseReveal.toFixed(3));
      el.showcasePanel.style.setProperty('--showcase-tx', `${showcaseTx.toFixed(2)}px`);
      el.showcasePanel.style.setProperty(
        '--showcase-pe',
        showcaseReveal > 0.35 ? 'auto' : 'none'
      );
    }

    function schedule() {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateStage);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    updateStage();
  }

  function initHeroMouseInteraction() {
    if (!el.heroStickyViewport || !el.heroCanCard || prefersReducedMotion) return;

    let targetRx = 0;
    let targetRy = 0;
    let currentRx = 0;
    let currentRy = 0;
    let lightX = 50;
    let lightY = 40;

    el.heroStickyViewport.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = el.heroStickyViewport.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      targetRy = nx * 16;
      targetRx = -ny * 14;
      lightX = clamp(((e.clientX - rect.left) / rect.width) * 100, 10, 90);
      lightY = clamp(((e.clientY - rect.top) / rect.height) * 100, 10, 90);
    });

    el.heroStickyViewport.addEventListener('pointerleave', () => {
      targetRx = 0;
      targetRy = 0;
      lightX = 50;
      lightY = 40;
    });

    function loop() {
      currentRx += (targetRx - currentRx) * 0.12;
      currentRy += (targetRy - currentRy) * 0.12;
      el.heroCanCard.style.setProperty('--mouse-rx', `${currentRx.toFixed(2)}deg`);
      el.heroCanCard.style.setProperty('--mouse-ry', `${currentRy.toFixed(2)}deg`);
      el.heroCanCard.style.setProperty('--light-x', `${lightX.toFixed(1)}%`);
      el.heroCanCard.style.setProperty('--light-y', `${lightY.toFixed(1)}%`);
      window.requestAnimationFrame(loop);
    }

    window.requestAnimationFrame(loop);
  }

  function initHeroParticles() {
    const canvas = el.heroCanvas;
    if (!canvas || prefersReducedMotion) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = Math.floor(rect.width);
      height = canvas.height = Math.floor(rect.height);
      const count = Math.min(48, Math.max(20, Math.floor(width / 30)));

      particles = Array.from({ length: count }, (_, idx) => ({
        isOrbiter: idx % 3 === 0,
        x: Math.random() * width,
        y: Math.random() * height,
        angle: Math.random() * Math.PI * 2,
        radiusX: 115 + Math.random() * 190,
        radiusY: 80 + Math.random() * 140,
        orbitSpeed: (Math.random() * 0.006 + 0.0025) * (idx % 2 === 0 ? 1 : -1),
        r: Math.random() * 2 + 0.8,
        vy: -(Math.random() * 0.42 + 0.14),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.5 + 0.18,
      }));
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.54;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        let x = p.x;
        let y = p.y;

        if (p.isOrbiter) {
          p.angle += p.orbitSpeed;
          x = cx + Math.cos(p.angle) * p.radiusX;
          y = cy + Math.sin(p.angle) * p.radiusY;
        } else {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
          x = p.x;
          y = p.y;
        }

        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${activeGlowRgb}, ${p.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `rgba(${activeGlowRgb}, 0.72)`;
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    resize();
    tick();
    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) window.cancelAnimationFrame(rafId);
      else tick();
    });
  }

  function renderHeroFlavorSwitcher() {
    if (!el.heroFlavorSwitcher) return;
    el.heroFlavorSwitcher.innerHTML = '';

    const fragment = document.createDocumentFragment();
    products.slice(0, 8).forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'flavor-switch-btn';
      if (p.id === activeHeroId) btn.classList.add('is-active');
      btn.dataset.heroId = String(p.id);
      btn.textContent = p.name.replace(/^(Aurelia|Vanguard|Sovereign|Imperial|Solstice|Nocturne|Obsidian|Monarch|Kronos|Aero|Valmont|Czar|Elysium|Cardinal|Eclipse|Verdant|Bastion|Geneva|Diplomat|Lumière)\s+/i, '');
      btn.addEventListener('click', () => switchHeroCan(p.id));
      fragment.appendChild(btn);
    });
    el.heroFlavorSwitcher.appendChild(fragment);
  }

  function switchHeroCan(id, animate = true) {
    const product = findProduct(id) || products[0];
    if (!product) return;

    activeHeroId = product.id;
    activeGlowRgb = product.glowRgb;
    document.documentElement.style.setProperty('--flavor-rgb', product.glowRgb);
    document.documentElement.style.setProperty('--flavor-btn-text', product.btnTextColor || '#09090b');

    document.querySelectorAll('.flavor-switch-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.heroId) === product.id);
    });

    const pText = getProductText(product);
    const applyFields = () => {
      el.heroCanImg.src = product.image;
      el.heroCanImg.alt = `${product.name} — ${product.metalPurity}`;
      el.showcaseMeta.textContent = `${getCategoryLabel(product.category)} · ${product.metalPurity}`;
      el.showcaseTitle.textContent = product.name;
      el.showcaseDesc.textContent = pText.fullDesc;
      el.showcaseNotes.textContent = pText.flavorNotes;
      el.showcasePrice.textContent = formatMad(product.price);
      el.heroCanImg.classList.remove('is-switching');
    };

    if (!animate) {
      applyFields();
      return;
    }

    el.heroCanImg.classList.add('is-switching');
    window.setTimeout(applyFields, 150);
  }

  /* ------------------------------------------------------------------------
     5. SCROLL OBSERVERS & COUNTERS
     ------------------------------------------------------------------------ */
  function animateCounter(node) {
    const target = Number(node.dataset.counter || 0);
    const suffix = node.dataset.suffix || '';
    if (prefersReducedMotion) {
      node.textContent = `${target.toLocaleString('en-US')}${suffix}`;
      return;
    }

    const duration = 1100;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = `${Math.round(target * eased).toLocaleString('en-US')}${suffix}`;
      if (progress < 1) window.requestAnimationFrame(frame);
    }

    window.requestAnimationFrame(frame);
  }

  function initScrollObservers() {
    const targets = document.querySelectorAll('.cinematic-section, .reveal-on-scroll, .specs-panel');
    const counters = document.querySelectorAll('[data-counter]');

    if (!('IntersectionObserver' in window) || prefersReducedMotion) {
      targets.forEach((tNode) => tNode.classList.add('is-visible'));
      counters.forEach(animateCounter);
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((node) => {
      if (node.getBoundingClientRect().top < window.innerHeight) {
        node.classList.add('is-visible');
      } else {
        obs.observe(node);
      }
    });

    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((c) => counterObs.observe(c));
  }

  /* ------------------------------------------------------------------------
     6. PRIVATE COLLECTION CATALOG (Precious-Metal Glows + 3D Tilt + Filter)
     ------------------------------------------------------------------------ */
  function attachCard3DTilt(card, maxDeg = 6) {
    if (!card || prefersReducedMotion) return;

    card.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rotateY = ((px - 0.5) * maxDeg * 2).toFixed(2);
      const rotateX = (-(py - 0.5) * maxDeg * 2).toFixed(2);

      card.style.setProperty('--card-mx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--card-my', `${(py * 100).toFixed(1)}%`);
      card.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  }

  function filterAndSortProducts() {
    const query = el.searchInput.value.trim().toLowerCase();
    const category = el.categoryFilter.value;
    const sortBy = el.sortFilter.value;

    const filtered = products.filter((p) => {
      const pText = getProductText(p);
      const matchCat = category === 'all' || p.category === category;
      const matchText =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.metalPurity.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        pText.description.toLowerCase().includes(query) ||
        pText.flavorNotes.toLowerCase().includes(query);
      return matchCat && matchText;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));

    displayProducts(sorted);
  }

  function displayProducts(list) {
    const hasFilter =
      el.searchInput.value.trim() !== '' ||
      el.categoryFilter.value !== 'all' ||
      el.sortFilter.value !== 'featured';

    el.catalogCount.textContent = t('showingFlavors', {
      shown: list.length,
      total: products.length,
    });
    el.resetFiltersBtn.hidden = !hasFilter;
    el.productsContainer.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state-box';
      const p = document.createElement('p');
      p.textContent = t('noFlavorsMatch');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary';
      btn.textContent = t('resetFilters');
      btn.addEventListener('click', resetFilters);
      empty.append(p, btn);
      el.productsContainer.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    list.forEach((product) => {
      const pText = getProductText(product);
      const card = document.createElement('article');
      card.className = 'product-card';
      card.style.setProperty('--card-rgb', product.glowRgb);
      card.style.setProperty('--card-btn-text', product.btnTextColor || '#09090b');

      const media = document.createElement('div');
      media.className = 'product-media';
      media.addEventListener('click', () => openProductModal(product.id));

      const img = document.createElement('img');
      img.className = 'product-img';
      img.src = product.image;
      img.alt = `${product.name} — ${product.metalPurity}`;
      img.loading = 'lazy';
      img.referrerPolicy = 'no-referrer';

      const detailsBtn = document.createElement('button');
      detailsBtn.type = 'button';
      detailsBtn.className = 'product-quick-inspect';
      detailsBtn.textContent = t('detailsBtn');
      detailsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        openProductModal(product.id);
      });

      media.append(img, detailsBtn);

      const body = document.createElement('div');
      body.className = 'product-body';

      const meta = document.createElement('p');
      meta.className = 'product-meta';
      meta.textContent = `${getCategoryLabel(product.category)} · ${product.metalPurity}`;

      const title = document.createElement('h3');
      title.className = 'product-title';
      title.textContent = product.name;
      title.addEventListener('click', () => openProductModal(product.id));

      const desc = document.createElement('p');
      desc.className = 'product-desc';
      desc.textContent = pText.description;

      const footer = document.createElement('div');
      footer.className = 'product-footer';

      const price = document.createElement('span');
      price.className = 'product-price';
      price.textContent = `${Number(product.price).toLocaleString('en-US')} MAD`;

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'add-btn';
      addBtn.textContent = t('addBtnUpper');
      addBtn.addEventListener('click', () => {
        addToCart(product.id, 1, 1);
        addBtn.classList.add('is-added');
        addBtn.textContent = t('addedUpper');
        window.setTimeout(() => {
          addBtn.classList.remove('is-added');
          addBtn.textContent = t('addBtnUpper');
        }, 800);
      });

      footer.append(price, addBtn);
      body.append(meta, title, desc, footer);
      card.append(media, body);

      attachCard3DTilt(card, 6);
      fragment.appendChild(card);
    });

    el.productsContainer.appendChild(fragment);
  }

  function resetFilters() {
    el.searchInput.value = '';
    el.categoryFilter.value = 'all';
    el.sortFilter.value = 'featured';
    filterAndSortProducts();
  }

  /* ------------------------------------------------------------------------
     7. PIECE DETAIL MODAL
     ------------------------------------------------------------------------ */
  function setModalGalleryView(view) {
    el.modalThumbBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.view === view);
    });

    if (view === 'specs') {
      el.modalMainImg.hidden = true;
      el.modalNutritionView.hidden = false;
    } else {
      el.modalNutritionView.hidden = true;
      el.modalMainImg.hidden = false;
      el.modalMainImg.classList.toggle('is-macro', view === 'macro');
    }
  }

  function updateModalPricing() {
    const product = findProduct(modalProductId);
    if (!product) return;
    const total = getPackUnitPrice(product.price, modalPackSize) * modalQty;
    el.modalPrice.textContent = formatMad(total);
    el.modalQtyValue.textContent = String(modalQty);
  }

  function openProductModal(id) {
    const product = findProduct(id);
    if (!product) return;

    modalProductId = product.id;
    modalPackSize = 1;
    modalQty = 1;
    const pText = getProductText(product);

    const dialog = el.productModal.querySelector('.modal-dialog');
    if (dialog) {
      dialog.style.setProperty('--modal-rgb', product.glowRgb);
      dialog.style.setProperty('--modal-btn-text', product.btnTextColor || '#09090b');
    }

    el.modalMainImg.src = product.image;
    el.modalMainImg.alt = `${product.name} — ${product.metalPurity}`;
    el.modalMeta.textContent = `${getCategoryLabel(product.category)} · ${product.metalPurity} · ${t('inStock')}`;
    el.modalTitle.textContent = product.name;
    el.modalDesc.textContent = pText.fullDesc;
    el.modalNotes.textContent = pText.flavorNotes;

    const specs = [
      [t('specMetal'), product.metalPurity || '18k Gold / PT950'],
      [t('specCalibreStone'), product.calibreOrStone || 'Atelier Bespoke'],
      [t('specDimensions'), product.dimensions || 'Standard Executive Fit'],
      [t('specWeight'), product.weight || 'Boutique Certified'],
      [t('specOrigin'), product.certification || 'Maison Hallmark'],
      [t('specUnitPrice'), formatMad(product.price)],
    ];

    el.modalNutritionList.innerHTML = '';
    specs.forEach(([k, v]) => {
      const row = document.createElement('div');
      row.className = 'nutrition-row';
      const dt = document.createElement('dt');
      dt.textContent = k;
      const dd = document.createElement('dd');
      dd.textContent = v;
      row.append(dt, dd);
      el.modalNutritionList.appendChild(row);
    });

    el.modalPackBtns.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.pack) === 1);
    });

    setModalGalleryView('studio');
    updateModalPricing();
    el.productModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeProductModal() {
    el.productModal.hidden = true;
    syncBodyScrollLock();
  }

  /* ------------------------------------------------------------------------
     8. VAULT BAG & PRIVATE CHECKOUT (COD + BANK WIRE / RIB)
     ------------------------------------------------------------------------ */
  function addToCart(id, packSize = 1, qty = 1) {
    const product = findProduct(id);
    if (!product) return;

    const existing = cart.find(
      (item) => item.id === product.id && (item.packSize || 1) === packSize
    );
    if (existing) {
      existing.quantity += qty;
    } else {
      cart.push({ id: product.id, packSize, quantity: qty });
    }

    updateCart();
    el.cartCount.classList.add('is-bumped');
    window.setTimeout(() => el.cartCount.classList.remove('is-bumped'), 220);
    showNotification(t('toastAdded', { name: product.name }));
  }

  function updateQuantity(id, packSize, delta) {
    const idx = cart.findIndex(
      (item) => item.id === id && (item.packSize || 1) === packSize
    );
    if (idx === -1) return;

    cart[idx].quantity += delta;
    if (cart[idx].quantity <= 0) {
      cart.splice(idx, 1);
    }
    updateCart();
  }

  function removeFromCart(id, packSize) {
    cart = cart.filter(
      (item) => !(item.id === id && (item.packSize || 1) === packSize)
    );
    updateCart();
  }

  function calculateTotalAmount() {
    return cart.reduce((sum, item) => {
      const product = findProduct(item.id);
      if (!product) return sum;
      return sum + getPackUnitPrice(product.price, item.packSize || 1) * item.quantity;
    }, 0);
  }

  function displayCart() {
    el.cartItems.innerHTML = '';

    if (cart.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-cart';
      empty.textContent = t('emptyCart');
      el.cartItems.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    cart.forEach((item) => {
      const product = findProduct(item.id);
      if (!product) return;
      const packSize = item.packSize || 1;
      const packMeta = PACK_MULTIPLIERS[packSize] || PACK_MULTIPLIERS[1];
      const lineTotal = getPackUnitPrice(product.price, packSize) * item.quantity;

      const row = document.createElement('div');
      row.className = 'cart-item';

      const img = document.createElement('img');
      img.className = 'cart-item-img';
      img.src = product.image;
      img.alt = product.name;
      img.referrerPolicy = 'no-referrer';

      const info = document.createElement('div');
      info.className = 'cart-item-info';

      const top = document.createElement('div');
      top.className = 'cart-item-top';

      const title = document.createElement('h4');
      title.textContent = product.name;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.className = 'remove-btn';
      removeBtn.textContent = t('removeBtn');
      removeBtn.addEventListener('click', () => removeFromCart(item.id, packSize));

      top.append(title, removeBtn);

      const packLabel = document.createElement('span');
      packLabel.className = 'cart-item-pack';
      packLabel.textContent = t(packMeta.key);

      const bottom = document.createElement('div');
      bottom.className = 'cart-item-bottom';

      const stepper = document.createElement('div');
      stepper.className = 'qty-stepper';

      const minusBtn = document.createElement('button');
      minusBtn.type = 'button';
      minusBtn.className = 'qty-btn';
      minusBtn.textContent = '-';
      minusBtn.setAttribute('aria-label', `Decrease quantity of ${product.name}`);
      minusBtn.addEventListener('click', () => updateQuantity(item.id, packSize, -1));

      const qtySpan = document.createElement('span');
      qtySpan.className = 'qty-value';
      qtySpan.textContent = String(item.quantity);

      const plusBtn = document.createElement('button');
      plusBtn.type = 'button';
      plusBtn.className = 'qty-btn';
      plusBtn.textContent = '+';
      plusBtn.setAttribute('aria-label', `Increase quantity of ${product.name}`);
      plusBtn.addEventListener('click', () => updateQuantity(item.id, packSize, 1));

      stepper.append(minusBtn, qtySpan, plusBtn);

      const price = document.createElement('span');
      price.className = 'cart-item-price';
      price.textContent = formatMad(lineTotal);

      bottom.append(stepper, price);
      info.append(top, packLabel, bottom);
      row.append(img, info);
      fragment.appendChild(row);
    });

    el.cartItems.appendChild(fragment);
  }

  function updateCart() {
    saveJson(STORAGE_KEY_CART, cart);
    displayCart();
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    el.cartCount.textContent = String(totalCount);
    el.cartTotal.textContent = formatMad(calculateTotalAmount());
  }

  function setPaymentMethod(method) {
    selectedPaymentMethod = method === 'bank' ? 'bank' : 'cod';
    el.paymentMethodInput.value = selectedPaymentMethod;

    el.paymentOptionBtns.forEach((btn) => {
      const active = btn.dataset.payment === selectedPaymentMethod;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-checked', String(active));
    });

    const isBank = selectedPaymentMethod === 'bank';
    el.bankPaymentFields.hidden = !isBank;

    if (isBank) {
      el.checkoutTotalLabel.textContent = t('bankTotalLabel');
      el.checkoutDisclosure.textContent = t('bankDisclosure');
      if (currentSession && !el.bankHolderName.value.trim()) {
        el.bankHolderName.value = currentSession.name;
      }
    } else {
      el.checkoutTotalLabel.textContent = t('codTotalLabel');
      el.checkoutDisclosure.textContent = t('codDisclosure');
    }
  }

  function updateCartViewHeaders() {
    if (!el.checkoutView.hidden) {
      el.drawerTitle.textContent = t('drawerCheckoutTitle');
      el.drawerSubtitle.textContent = t('drawerCheckoutSub');
    } else if (!el.orderConfirmView.hidden) {
      el.drawerTitle.textContent = t('drawerSummaryTitle');
      el.drawerSubtitle.textContent = t('drawerSummarySub');
    } else {
      el.drawerTitle.textContent = t('drawerCartTitle');
      el.drawerSubtitle.textContent = t('drawerCartSub');
    }
  }

  function showCartView(view) {
    el.cartItemsView.hidden = view !== 'cart';
    el.checkoutView.hidden = view !== 'checkout';
    el.orderConfirmView.hidden = view !== 'confirm';

    updateCartViewHeaders();
    if (view === 'checkout') {
      el.checkoutTotalAmount.textContent = formatMad(calculateTotalAmount());
      if (currentSession && !el.customerName.value.trim()) {
        el.customerName.value = currentSession.name;
      }
      setPaymentMethod(selectedPaymentMethod);
    }
  }

  function openCart() {
    showCartView('cart');
    el.cartSidebar.classList.add('active');
    el.cartOverlay.classList.add('active');
    el.cartBtn.setAttribute('aria-expanded', 'true');
  }

  function closeCartSidebar() {
    el.cartSidebar.classList.remove('active');
    el.cartOverlay.classList.remove('active');
    el.cartBtn.setAttribute('aria-expanded', 'false');
  }

  function handleCheckoutSubmit(event) {
    event.preventDefault();
    if (cart.length === 0) {
      showCartView('cart');
      return;
    }

    const nameVal = el.customerName.value.trim();
    const phoneRaw = el.customerPhone.value.replace(/[\s\-()]/g, '');
    const cityVal = el.customerCity.value.trim();
    const addrVal = el.customerAddress.value.trim();
    const isBank = selectedPaymentMethod === 'bank';
    const bankNameVal = el.bankName.value.trim();
    const bankHolderVal = el.bankHolderName.value.trim();
    const bankRefVal = el.bankReference.value.trim();

    [
      el.customerName,
      el.customerPhone,
      el.customerCity,
      el.customerAddress,
      el.bankName,
      el.bankHolderName,
      el.bankReference,
    ].forEach((i) => i.classList.remove('is-invalid'));

    el.errorName.textContent = '';
    el.errorPhone.textContent = '';
    el.errorCity.textContent = '';
    el.errorAddress.textContent = '';
    el.errorBankName.textContent = '';
    el.errorBankHolder.textContent = '';
    el.errorBankRef.textContent = '';

    let valid = true;
    if (nameVal.length < 3) {
      el.customerName.classList.add('is-invalid');
      el.errorName.textContent = t('errName');
      valid = false;
    }
    if (!/^(?:\+212|0)[5-7]\d{8}$/.test(phoneRaw)) {
      el.customerPhone.classList.add('is-invalid');
      el.errorPhone.textContent = t('errPhone');
      valid = false;
    }
    if (!cityVal) {
      el.customerCity.classList.add('is-invalid');
      el.errorCity.textContent = t('errCity');
      valid = false;
    }
    if (addrVal.length < 6) {
      el.customerAddress.classList.add('is-invalid');
      el.errorAddress.textContent = t('errAddress');
      valid = false;
    }

    if (isBank) {
      if (!bankNameVal) {
        el.bankName.classList.add('is-invalid');
        el.errorBankName.textContent = t('errBankName');
        valid = false;
      }
      if (bankHolderVal.length < 3) {
        el.bankHolderName.classList.add('is-invalid');
        el.errorBankHolder.textContent = t('errBankHolder');
        valid = false;
      }
      if (bankRefVal.length < 4) {
        el.bankReference.classList.add('is-invalid');
        el.errorBankRef.textContent = t('errBankRef');
        valid = false;
      }
    }

    if (!valid) return;

    const totalMad = calculateTotalAmount();
    const ref = `AV-${Math.floor(1000 + Math.random() * 9000)}`;
    const paymentLabel = isBank ? `${t('payBankTitle')} (${bankNameVal})` : t('payCodTitle');

    const orderItems = cart
      .map((item) => {
        const prod = findProduct(item.id);
        if (!prod) return null;
        return {
          id: prod.id,
          name: prod.name,
          packSize: item.packSize || 1,
          quantity: item.quantity,
          subtotalMad: getPackUnitPrice(prod.price, item.packSize || 1) * item.quantity,
        };
      })
      .filter(Boolean);

    const newOrder = {
      ref,
      createdAt: new Date().toLocaleString(),
      customerName: nameVal,
      phone: el.customerPhone.value.trim(),
      city: cityVal,
      address: addrVal,
      paymentMethod: paymentLabel,
      bankHolder: isBank ? bankHolderVal : '',
      bankReference: isBank ? bankRefVal : '',
      items: orderItems,
      totalMad,
      status: 'Pending',
    };

    orders.unshift(newOrder);
    saveJson(STORAGE_KEY_ORDERS, orders);

    el.confirmRef.textContent = `#${ref}`;
    el.confirmCopy.textContent = isBank ? t('confirmCopyBank') : t('confirmCopyCod');

    el.confirmDetails.innerHTML = '';
    const summaryRows = [
      [t('labelFullName').replace(' *', ''), nameVal],
      [t('labelPhone').replace(' *', ''), el.customerPhone.value.trim()],
      [t('labelCity').replace(' *', ''), cityVal],
      [t('labelAddress').replace(' *', ''), addrVal],
      [t('labelPaymentMethod').replace(' *', ''), paymentLabel],
    ];
    if (isBank) {
      summaryRows.push(
        [t('labelBankHolder').replace(' *', ''), bankHolderVal],
        [t('labelBankRef').replace(' *', ''), bankRefVal]
      );
    }
    summaryRows.push([t('totalLabel'), formatMad(totalMad)]);

    summaryRows.forEach(([label, val]) => {
      const div = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      const span = document.createElement('span');
      span.textContent = val;
      div.append(strong, span);
      el.confirmDetails.appendChild(div);
    });

    cart = [];
    updateCart();
    el.checkoutForm.reset();
    setPaymentMethod('cod');
    showCartView('confirm');
    renderAdminDashboard();
    showNotification(t('toastOrderSaved', { ref }));
  }

  /* ------------------------------------------------------------------------
     9. AUTHENTICATION MODAL (LOGIN & REGISTER)
     ------------------------------------------------------------------------ */
  function updateAuthNavUI() {
    const signedIn = Boolean(currentSession && currentSession.email);
    el.authNavGuest.hidden = signedIn;
    el.authNavUser.hidden = !signedIn;
    el.mobileAuthGuest.hidden = signedIn;
    el.mobileAuthUser.hidden = !signedIn;

    if (signedIn) {
      el.authUserName.textContent = currentSession.name;
      el.mobileAuthUserName.textContent = currentSession.name;
    }
  }

  function setAuthMode(mode) {
    authMode = mode === 'register' ? 'register' : 'login';
    const isReg = authMode === 'register';

    el.authTabLogin.classList.toggle('is-active', !isReg);
    el.authTabLogin.setAttribute('aria-selected', String(!isReg));
    el.authTabRegister.classList.toggle('is-active', isReg);
    el.authTabRegister.setAttribute('aria-selected', String(isReg));

    el.authNameGroup.hidden = !isReg;
    el.authModalTitle.textContent = isReg ? t('authCreateAccount') : t('authSignIn');
    el.authSubmitBtn.textContent = isReg ? t('authRegisterBtn') : t('authSignIn');
    el.authFormError.hidden = true;
    el.errorAuthName.textContent = '';
    el.errorAuthEmail.textContent = '';
    el.errorAuthPassword.textContent = '';
  }

  function openAuthModal(mode = 'login') {
    setAuthMode(mode);
    el.authModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeAuthModal() {
    el.authModal.hidden = true;
    syncBodyScrollLock();
  }

  function handleAuthSubmit(event) {
    event.preventDefault();
    const nameVal = el.authFullName.value.trim();
    const emailVal = el.authEmail.value.trim().toLowerCase();
    const passVal = el.authPassword.value;

    el.errorAuthName.textContent = '';
    el.errorAuthEmail.textContent = '';
    el.errorAuthPassword.textContent = '';
    el.authFormError.hidden = true;

    let valid = true;
    if (authMode === 'register' && nameVal.length < 3) {
      el.errorAuthName.textContent = t('errName');
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      el.errorAuthEmail.textContent = t('errEmail');
      valid = false;
    }
    if (passVal.length < 6) {
      el.errorAuthPassword.textContent = t('errPassword');
      valid = false;
    }
    if (!valid) return;

    if (authMode === 'register') {
      const exists = users.some((u) => u.email === emailVal);
      if (exists) {
        el.authFormError.textContent = t('errDuplicateEmail');
        el.authFormError.hidden = false;
        return;
      }

      const newUser = {
        id: Date.now(),
        name: nameVal,
        email: emailVal,
        passHash: encodeSecret(passVal),
        createdAt: new Date().toLocaleDateString(),
      };
      users.push(newUser);
      saveJson(STORAGE_KEY_USERS, users);

      currentSession = { id: newUser.id, name: newUser.name, email: newUser.email };
      saveJson(STORAGE_KEY_SESSION, currentSession);
      updateAuthNavUI();
      renderAdminDashboard();
      el.authForm.reset();
      closeAuthModal();
      showNotification(t('toastWelcome', { name: newUser.name }));
      return;
    }

    const matched = users.find(
      (u) => u.email === emailVal && u.passHash === encodeSecret(passVal)
    );
    if (!matched) {
      el.authFormError.textContent = t('errBadLogin');
      el.authFormError.hidden = false;
      return;
    }

    currentSession = { id: matched.id, name: matched.name, email: matched.email };
    saveJson(STORAGE_KEY_SESSION, currentSession);
    updateAuthNavUI();
    el.authForm.reset();
    closeAuthModal();
    showNotification(t('toastSignedIn', { name: matched.name }));
  }

  function handleLogout() {
    currentSession = null;
    try {
      localStorage.removeItem(STORAGE_KEY_SESSION);
    } catch {
      // Ignore storage error
    }
    updateAuthNavUI();
    showNotification(t('toastSignedOut'));
  }

  /* ------------------------------------------------------------------------
     10. ADMIN DASHBOARD MODAL (PIECES, ORDERS & CLIENTS)
     ------------------------------------------------------------------------ */
  function openAdminModal(tab = 'products') {
    switchAdminTab(tab);
    renderAdminDashboard();
    el.adminModal.hidden = false;
    syncBodyScrollLock();
  }

  function closeAdminModal() {
    el.adminModal.hidden = true;
    syncBodyScrollLock();
  }

  function switchAdminTab(tabName) {
    el.adminTabBtns.forEach((btn) => {
      const active = btn.dataset.adminTab === tabName;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    el.adminPanelProducts.hidden = tabName !== 'products';
    el.adminPanelOrders.hidden = tabName !== 'orders';
    el.adminPanelUsers.hidden = tabName !== 'users';
  }

  function resetAdminProductForm() {
    el.adminEditProductId.value = '';
    el.adminProductFormTitle.textContent = t('adminAddProduct');
    el.adminCancelEditBtn.hidden = true;
    el.adminProductError.hidden = true;
    el.adminProductForm.reset();
    el.adminProdPrice.value = '25000';
  }

  function startEditingProduct(product) {
    el.adminEditProductId.value = String(product.id);
    el.adminProductFormTitle.textContent = t('adminEditProduct', { name: product.name });
    el.adminCancelEditBtn.hidden = false;
    el.adminProductError.hidden = true;

    el.adminProdName.value = product.name;
    el.adminProdCategory.value = product.category;
    el.adminProdPrice.value = String(product.price);
    el.adminProdImage.value = product.image;
    el.adminProdGlow.value = product.glowRgb;
    el.adminProdDesc.value = product.description;
    switchAdminTab('products');
  }

  function handleAdminProductSubmit(event) {
    event.preventDefault();
    const editId = el.adminEditProductId.value ? Number(el.adminEditProductId.value) : null;
    const nameVal = el.adminProdName.value.trim();
    const catVal = el.adminProdCategory.value;
    const priceVal = Number(el.adminProdPrice.value);
    const imgVal = el.adminProdImage.value;
    const glowVal = el.adminProdGlow.value;
    const descVal = el.adminProdDesc.value.trim();

    if (nameVal.length < 3 || !Number.isFinite(priceVal) || priceVal <= 0 || descVal.length < 5) {
      el.adminProductError.textContent = t('errAdminProduct');
      el.adminProductError.hidden = false;
      return;
    }

    el.adminProductError.hidden = true;
    const btnTextColor = GLOW_BTN_TEXT_MAP[glowVal] || '#09090b';

    if (editId) {
      const target = findProduct(editId);
      if (target) {
        target.name = nameVal;
        target.category = catVal;
        target.price = priceVal;
        target.image = imgVal;
        target.glowRgb = glowVal;
        target.btnTextColor = btnTextColor;
        target.description = descVal;
        target.fullDesc = descVal;
      }
      showNotification(nameVal);
    } else {
      const nextId = products.reduce((max, p) => Math.max(max, p.id), 0) + 1;
      const isPlatinum = glowVal === '203, 213, 225' || glowVal === '229, 231, 235';
      products.push({
        id: nextId,
        name: nameVal,
        category: catVal,
        price: priceVal,
        metalPurity: isPlatinum ? '950 Platinum' : '18k Gold 750',
        calibreOrStone: catVal === 'Watches' ? 'Mechanical Automatic' : 'VVS1 Bespoke Setting',
        dimensions: 'Executive Specification',
        weight: 'Atelier Certified',
        certification: 'Maison Hallmark',
        glowRgb: glowVal,
        btnTextColor,
        image: imgVal,
        description: descVal,
        fullDesc: descVal,
        flavorNotes: `${catVal} · ${isPlatinum ? '950 Platinum' : '18k Gold 750'}`,
      });
      showNotification(nameVal);
    }

    saveJson(STORAGE_KEY_PRODUCTS, products);
    resetAdminProductForm();
    renderAdminDashboard();
    renderHeroFlavorSwitcher();
    switchHeroCan(activeHeroId, false);
    filterAndSortProducts();
    updateCart();
  }

  function deleteProductFromAdmin(id) {
    if (products.length <= 1) return;
    products = products.filter((p) => p.id !== id);
    cart = cart.filter((item) => item.id !== id);
    if (activeHeroId === id && products[0]) {
      activeHeroId = products[0].id;
    }
    saveJson(STORAGE_KEY_PRODUCTS, products);
    renderAdminDashboard();
    renderHeroFlavorSwitcher();
    switchHeroCan(activeHeroId, false);
    filterAndSortProducts();
    updateCart();
  }

  function resetCatalogToDefault() {
    products = DEFAULT_PRODUCTS.map((p) => ({ ...p }));
    activeHeroId = products[0].id;
    saveJson(STORAGE_KEY_PRODUCTS, products);
    resetAdminProductForm();
    renderAdminDashboard();
    renderHeroFlavorSwitcher();
    switchHeroCan(activeHeroId, false);
    filterAndSortProducts();
    updateCart();
  }

  function renderAdminDashboard() {
    el.adminStatProducts.textContent = String(products.length);
    el.adminStatOrders.textContent = String(orders.length);
    el.adminStatUsers.textContent = String(users.length);

    if (!el.adminEditProductId.value) {
      el.adminProductFormTitle.textContent = t('adminAddProduct');
    }

    // 1. Pieces List
    el.adminProductsList.innerHTML = '';
    const prodFrag = document.createDocumentFragment();
    products.forEach((p) => {
      const row = document.createElement('div');
      row.className = 'admin-item-row';

      const lead = document.createElement('div');
      lead.className = 'admin-item-lead';

      const img = document.createElement('img');
      img.className = 'admin-item-thumb';
      img.src = p.image;
      img.alt = p.name;
      img.referrerPolicy = 'no-referrer';

      const meta = document.createElement('div');
      meta.className = 'admin-item-meta';

      const title = document.createElement('p');
      title.className = 'admin-item-title';
      title.textContent = p.name;

      const sub = document.createElement('p');
      sub.className = 'admin-item-sub';
      sub.textContent = `${getCategoryLabel(p.category)} · ${formatMad(p.price)}`;

      meta.append(title, sub);
      lead.append(img, meta);

      const actions = document.createElement('div');
      actions.className = 'admin-row-actions';

      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'admin-mini-btn';
      editBtn.textContent = t('editBtn');
      editBtn.addEventListener('click', () => startEditingProduct(p));

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'admin-mini-btn admin-mini-btn--danger';
      delBtn.textContent = t('deleteBtn');
      delBtn.addEventListener('click', () => deleteProductFromAdmin(p.id));

      actions.append(editBtn, delBtn);
      row.append(lead, actions);
      prodFrag.appendChild(row);
    });
    el.adminProductsList.appendChild(prodFrag);

    // 2. Orders List
    el.adminOrdersList.innerHTML = '';
    if (orders.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-cart';
      empty.textContent = t('noOrdersYet');
      el.adminOrdersList.appendChild(empty);
    } else {
      const ordFrag = document.createDocumentFragment();
      orders.forEach((order, index) => {
        const card = document.createElement('div');
        card.className = 'admin-order-card';

        const top = document.createElement('div');
        top.className = 'admin-order-top';

        const refSpan = document.createElement('span');
        refSpan.className = 'admin-order-ref';
        refSpan.textContent = `#${order.ref} · ${formatMad(order.totalMad)}`;

        const statusSelect = document.createElement('select');
        statusSelect.className = 'admin-status-select';
        statusSelect.setAttribute('aria-label', `Order status for ${order.ref}`);
        ['Pending', 'Confirmed', 'Dispatched', 'Delivered'].forEach((statusOpt) => {
          const opt = document.createElement('option');
          opt.value = statusOpt;
          opt.textContent = statusOpt;
          if (order.status === statusOpt) opt.selected = true;
          statusSelect.appendChild(opt);
        });
        statusSelect.addEventListener('change', () => {
          orders[index].status = statusSelect.value;
          saveJson(STORAGE_KEY_ORDERS, orders);
          showNotification(`#${order.ref}: ${statusSelect.value}`);
        });

        top.append(refSpan, statusSelect);

        const body = document.createElement('div');
        body.className = 'admin-order-body';

        const customerLine = document.createElement('div');
        customerLine.textContent = `${order.customerName} · ${order.phone} · ${order.city}`;

        const addrLine = document.createElement('div');
        addrLine.textContent = order.address;

        const payLine = document.createElement('div');
        payLine.textContent = order.bankReference
          ? `${order.paymentMethod} · Ref: ${order.bankReference}`
          : order.paymentMethod;

        const itemsLine = document.createElement('div');
        itemsLine.textContent = (order.items || [])
          .map((it) => `${it.quantity}x ${it.name} (x${it.packSize})`)
          .join(', ');

        body.append(customerLine, addrLine, payLine, itemsLine);
        card.append(top, body);
        ordFrag.appendChild(card);
      });
      el.adminOrdersList.appendChild(ordFrag);
    }

    // 3. Clients List
    el.adminUsersList.innerHTML = '';
    if (users.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-cart';
      empty.textContent = t('noUsersYet');
      el.adminUsersList.appendChild(empty);
    } else {
      const usrFrag = document.createDocumentFragment();
      users.forEach((u) => {
        const row = document.createElement('div');
        row.className = 'admin-user-row';

        const meta = document.createElement('div');
        meta.className = 'admin-item-meta';

        const title = document.createElement('p');
        title.className = 'admin-item-title';
        title.textContent = u.name;

        const sub = document.createElement('p');
        sub.className = 'admin-item-sub';
        sub.textContent = `${u.email} · ${u.createdAt || ''}`;

        meta.append(title, sub);
        row.appendChild(meta);
        usrFrag.appendChild(row);
      });
      el.adminUsersList.appendChild(usrFrag);
    }
  }

  /* ------------------------------------------------------------------------
     11. EVENTS & INITIALIZATION
     ------------------------------------------------------------------------ */
  function bindEvents() {
    window.addEventListener(
      'scroll',
      () => el.header.classList.toggle('is-scrolled', window.scrollY > 24),
      { passive: true }
    );

    if (el.langSelect) {
      el.langSelect.addEventListener('change', (e) => {
        applyLanguage(e.target.value, true);
      });
    }

    el.mobileMenuBtn.addEventListener('click', () => {
      const open = el.mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      el.mobileMenuBtn.setAttribute('aria-expanded', String(!open));
      el.mobileNavPanel.hidden = open;
    });

    el.mobileNavPanel.addEventListener('click', (e) => {
      if (e.target.closest('a, button')) {
        el.mobileMenuBtn.setAttribute('aria-expanded', 'false');
        el.mobileNavPanel.hidden = true;
      }
    });

    // Navbar Admin & Auth Buttons
    el.adminNavBtn.addEventListener('click', () => openAdminModal('products'));
    el.mobileAdminBtn.addEventListener('click', () => openAdminModal('products'));
    el.loginNavBtn.addEventListener('click', () => openAuthModal('login'));
    el.mobileLoginBtn.addEventListener('click', () => openAuthModal('login'));
    el.registerNavBtn.addEventListener('click', () => openAuthModal('register'));
    el.mobileRegisterBtn.addEventListener('click', () => openAuthModal('register'));
    el.logoutNavBtn.addEventListener('click', handleLogout);
    el.mobileLogoutBtn.addEventListener('click', handleLogout);

    // Auth Modal Events
    el.closeAuthModal.addEventListener('click', closeAuthModal);
    el.authModal.addEventListener('click', (e) => {
      if (e.target === el.authModal) closeAuthModal();
    });
    el.authTabLogin.addEventListener('click', () => setAuthMode('login'));
    el.authTabRegister.addEventListener('click', () => setAuthMode('register'));
    el.authForm.addEventListener('submit', handleAuthSubmit);

    // Admin Modal Events
    el.closeAdminModal.addEventListener('click', closeAdminModal);
    el.adminModal.addEventListener('click', (e) => {
      if (e.target === el.adminModal) closeAdminModal();
    });
    el.adminTabBtns.forEach((btn) => {
      btn.addEventListener('click', () => switchAdminTab(btn.dataset.adminTab));
    });
    el.adminProductForm.addEventListener('submit', handleAdminProductSubmit);
    el.adminCancelEditBtn.addEventListener('click', resetAdminProductForm);
    el.adminResetCatalogBtn.addEventListener('click', resetCatalogToDefault);
    el.adminClearOrdersBtn.addEventListener('click', () => {
      orders = [];
      saveJson(STORAGE_KEY_ORDERS, orders);
      renderAdminDashboard();
    });

    // Hero Interactions
    el.heroCanCard.addEventListener('click', () => openProductModal(activeHeroId));
    el.heroInspectBtn.addEventListener('click', () => openProductModal(activeHeroId));
    el.showcaseAddBtn.addEventListener('click', () => addToCart(activeHeroId, 1, 1));

    // Catalog Filters
    el.searchInput.addEventListener('input', filterAndSortProducts);
    el.categoryFilter.addEventListener('change', filterAndSortProducts);
    el.sortFilter.addEventListener('change', filterAndSortProducts);
    el.resetFiltersBtn.addEventListener('click', resetFilters);

    // Product Detail Modal
    el.closeModalBtn.addEventListener('click', closeProductModal);
    el.productModal.addEventListener('click', (e) => {
      if (e.target === el.productModal) closeProductModal();
    });

    el.modalThumbBtns.forEach((btn) => {
      btn.addEventListener('click', () => setModalGalleryView(btn.dataset.view));
    });

    el.modalPackBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        modalPackSize = Number(btn.dataset.pack);
        el.modalPackBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        updateModalPricing();
      });
    });

    el.modalQtyMinus.addEventListener('click', () => {
      modalQty = Math.max(1, modalQty - 1);
      updateModalPricing();
    });

    el.modalQtyPlus.addEventListener('click', () => {
      modalQty = Math.min(20, modalQty + 1);
      updateModalPricing();
    });

    el.modalAddCartBtn.addEventListener('click', () => {
      if (!modalProductId) return;
      addToCart(modalProductId, modalPackSize, modalQty);
      closeProductModal();
      openCart();
    });

    // Cart & Checkout
    el.cartBtn.addEventListener('click', openCart);
    el.closeCart.addEventListener('click', closeCartSidebar);
    el.cartOverlay.addEventListener('click', closeCartSidebar);

    el.checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showNotification(t('emptyCart'));
        return;
      }
      showCartView('checkout');
    });

    el.paymentOptionBtns.forEach((btn) => {
      btn.addEventListener('click', () => setPaymentMethod(btn.dataset.payment));
    });

    el.backToCartBtn.addEventListener('click', () => showCartView('cart'));
    el.checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    el.continueShoppingBtn.addEventListener('click', () => {
      closeCartSidebar();
      showCartView('cart');
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!el.productModal.hidden) closeProductModal();
      if (!el.authModal.hidden) closeAuthModal();
      if (!el.adminModal.hidden) closeAdminModal();
      if (el.cartSidebar.classList.contains('active')) closeCartSidebar();
    });
  }

  function init() {
    initPreloader();
    initHeroParticles();
    initScrollStorytelling();
    initHeroMouseInteraction();
    initScrollObservers();
    renderHeroFlavorSwitcher();
    updateAuthNavUI();
    bindEvents();
    applyLanguage(currentLang, false);
    updateCart();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
