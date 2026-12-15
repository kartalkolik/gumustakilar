import {
  CategoryId,
  CollectionId,
  LanguageCode,
  Product,
  ThemeId,
} from '../types/jewelry';

export const THEME_OPTIONS: {
  id: ThemeId;
  swatch: string;
  accentSwatch: string;
}[] = [
  {id: 'alabaster', swatch: '#FAF9F6', accentSwatch: '#121211'},
  {id: 'obsidian', swatch: '#0E0E0D', accentSwatch: '#F5F3EE'},
  {id: 'travertine', swatch: '#EFEAE1', accentSwatch: '#3D3126'},
  {id: 'slate', swatch: '#ECEEF0', accentSwatch: '#1A2430'},
];

export const LANGUAGE_OPTIONS: {code: LanguageCode; label: string; nativeName: string}[] = [
  {code: 'tr', label: 'TR', nativeName: 'Türkçe'},
  {code: 'en', label: 'EN', nativeName: 'English'},
  {code: 'de', label: 'DE', nativeName: 'Deutsch'},
];

interface TranslationBundle {
  brandName: string;
  nav: {
    collections: string;
    earrings: string;
    necklaces: string;
    rings: string;
    atelier: string;
    cart: string;
  };
  preferences: {
    themeLabel: string;
    languageLabel: string;
    themes: Record<ThemeId, string>;
  };
  hero: {
    kicker: string;
    headline: string;
    body: string;
    ctaPrimary: string;
    ctaSecondary: string;
    imageAlt: string;
  };
  catalog: {
    kicker: string;
    heading: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearch: string;
    currencyAria: string;
    collections: Record<CollectionId, string>;
    categories: Record<CategoryId, string>;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
    addToBag: string;
    silverTitle: string;
    vermeilTitle: string;
    wishlistAdd: string;
    wishlistRemove: string;
  };
  pdp: {
    closeAria: string;
    finishLabel: string;
    silverName: string;
    silverDesc: string;
    vermeilName: string;
    vermeilDesc: string;
    sizeLabel: string;
    weightLabel: string;
    dimensionsLabel: string;
    addToCartPrefix: string;
  };
  atelier: {
    kicker: string;
    heading: string;
    body: string;
    imageAlt: string;
    pillars: {title: string; desc: string}[];
  };
  cart: {
    ariaLabel: string;
    titleBag: string;
    titleCheckout: string;
    titleReceipt: string;
    closeAria: string;
    orderReceived: string;
    preparingPrefix: string;
    receiptGreeting: (name: string) => string;
    recipient: string;
    city: string;
    payment: string;
    total: string;
    continueShopping: string;
    emptyTitle: string;
    emptyBody: string;
    backToCatalog: string;
    freeShippingUnlocked: string;
    freeShippingRemaining: (amount: string) => string;
    subtotal: string;
    shipping: string;
    free: string;
    checkoutBtn: string;
    backBtn: string;
    confirmOrderBtn: string;
    removeAria: string;
    decreaseAria: string;
    increaseAria: string;
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      phone: string;
      city: string;
      address: string;
      addressPlaceholder: string;
      paymentMethod: string;
      card: string;
      transfer: string;
      cod: string;
    };
  };
  footer: {
    summary: string;
    collectionsTitle: string;
    serviceTitle: string;
    supportLine: string;
    shippingNote: string;
    publishGuideBtn: string;
    copyrightSuffix: string;
    craftTag: string;
  };
  publish: {
    ariaLabel: string;
    kicker: string;
    title: (domain: string) => string;
    closeAria: string;
    githubUserLabel: string;
    repoNameLabel: string;
    domainFormatLabel: string;
    step1Title: string;
    step1Body: string;
    copyCommands: string;
    copied: string;
    copy: string;
    step2Title: string;
    step2BodyBefore: string;
    step2BodyMiddle: string;
    step2BodyAfter: string;
    downloadCname: string;
    githubDocsLink: string;
    step3Title: string;
    step3Body: string;
    tableType: string;
    tableHost: string;
    tableValue: string;
    tableCopy: string;
    idnNote: string;
  };
  toastAdded: (name: string) => string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  tr: {
    brandName: 'Gümüş Takılar',
    nav: {
      collections: 'Koleksiyonlar',
      earrings: 'Küpeler',
      necklaces: 'Kolyeler',
      rings: 'Yüzükler',
      atelier: 'Atölye',
      cart: 'Sepet',
    },
    preferences: {
      themeLabel: 'Tema',
      languageLabel: 'Dil',
      themes: {
        alabaster: 'Alabaster',
        obsidian: 'Obsidyen',
        travertine: 'Traverten',
        slate: 'Arduvaz',
      },
    },
    hero: {
      kicker: '925 Ayar Gümüş · Altın Vermeil · İstanbul',
      headline: 'Kusursuz simetriyi kıran heykelsi formlar.',
      body: 'Gümüş Takılar ve çağdaş tasarım seçkisi; yalın çizgileri beklenmedik asimetrilerle birleştirir. İstanbul’da usta ellerde 925 ayar gümüş ve 3 mikron altın vermeil ile üretilir.',
      ctaPrimary: 'Koleksiyonu Keşfet',
      ctaSecondary: 'Malzeme & İşçilik',
      imageAlt: '925 ayar heykelsi gümüş ear cuff ve zincir kolye editoryal çekimi',
    },
    catalog: {
      kicker: 'Seçili Koleksiyonlar',
      heading: 'Tasarım Gümüş & Vermeil Kataloğu',
      searchPlaceholder: 'Parça veya seri ara...',
      searchAria: 'Katalogda ara',
      clearSearch: 'Aramayı temizle',
      currencyAria: 'Para birimi',
      collections: {
        all: 'Tümü',
        boucle: 'Boucle',
        'naked-crystals': 'Naked Crystals',
        'ripped-chain': 'Ripped-Chain',
        perlum: 'Perlum',
        'klasik-925': 'Klasik 925',
      },
      categories: {
        all: 'Tüm Kategoriler',
        earrings: 'Küpeler & Ear Cuff',
        necklaces: 'Kolyeler',
        rings: 'Yüzükler',
        bracelets: 'Bileklikler',
      },
      emptyTitle: 'Seçtiğiniz kriterlere uygun parça bulunamadı.',
      emptyBody: 'Arama terimini değiştirebilir veya tüm koleksiyonları görüntüleyebilirsiniz.',
      resetFilters: 'Filtreleri Temizle',
      addToBag: 'Sepete Ekle',
      silverTitle: '925 Ayar Gümüş',
      vermeilTitle: '18K Altın Vermeil',
      wishlistAdd: 'favorilere ekle',
      wishlistRemove: 'favorilerden çıkar',
    },
    pdp: {
      closeAria: 'Detay penceresini kapat',
      finishLabel: 'Materyal Kaplama',
      silverName: '925 Ayar Gümüş',
      silverDesc: 'Rodyum kaplama',
      vermeilName: '18K Altın Vermeil',
      vermeilDesc: '3 mikron altın',
      sizeLabel: 'Ölçü Seçimi',
      weightLabel: 'Ağırlık',
      dimensionsLabel: 'Ölçüler',
      addToCartPrefix: 'Sepete Ekle',
    },
    atelier: {
      kicker: 'gümüstakilar.com · Atölye Felsefesi',
      heading: 'Seri üretim değil, elde şekillenen zamansız denge.',
      body: 'Her parça, geleneksel kuyumculuk birikimini çağdaş asimetrik tasarım diliyle buluşturarak İstanbul’daki atölyemizde üretilir. Takılarımız yalnızca görünümü tamamlamak için değil, taşıyıcısının duruşuna sessiz bir karakter katmak için tasarlanır.',
      imageAlt: 'İstanbul gümüş takı atölyesi el işçiliği tezgahı',
      pillars: [
        {
          title: '925 Ayar & Rodyum',
          desc: 'Kararmayı geciktiren yüksek parlaklıkta rodyum koruma kaplaması.',
        },
        {
          title: '3 Mikron Vermeil',
          desc: '925 ayar gümüş üzerine kalın 18 ayar altın vermeil seçeneği.',
        },
        {
          title: 'Nikel İçermez',
          desc: 'Tüm kaplamalar hipoalerjeniktir; 2 yıl atölye bakım garantilidir.',
        },
      ],
    },
    cart: {
      ariaLabel: 'Alışveriş Sepeti',
      titleBag: 'Alışveriş Sepeti',
      titleCheckout: 'Teslimat Bilgileri',
      titleReceipt: 'Sipariş Özeti',
      closeAria: 'Sepeti kapat',
      orderReceived: 'Siparişiniz Alındı',
      preparingPrefix: 'Hazırlanıyor',
      receiptGreeting: (name) =>
        `Sayın ${name}, İstanbul atölyemizde sigortalı paketleme süreciniz başlatıldı.`,
      recipient: 'Alıcı',
      city: 'Şehir',
      payment: 'Ödeme',
      total: 'Toplam',
      continueShopping: 'Alışverişe Devam Et',
      emptyTitle: 'Sepetiniz şu an boş.',
      emptyBody: '925 ayar gümüş ve altın vermeil koleksiyonlarımızdan seçkin parçalar ekleyin.',
      backToCatalog: 'Kataloğa Dön',
      freeShippingUnlocked: 'Sigortalı ücretsiz kargo hakkı kazandınız.',
      freeShippingRemaining: (amount) =>
        `${amount} daha ekleyin, sigortalı kargo ücretsiz olsun.`,
      subtotal: 'Ara Toplam',
      shipping: 'Sigortalı Kargo',
      free: 'Ücretsiz',
      checkoutBtn: 'Siparişi Tamamla',
      backBtn: 'Geri',
      confirmOrderBtn: 'Siparişi Onayla',
      removeAria: 'kaldır',
      decreaseAria: 'Adet azalt',
      increaseAria: 'Adet artır',
      form: {
        fullName: 'Ad Soyad',
        fullNamePlaceholder: 'Örn. Selin Demir',
        phone: 'Telefon',
        city: 'Şehir',
        address: 'Teslimat Adresi',
        addressPlaceholder: 'Mahalle, sokak, bina ve daire numarası',
        paymentMethod: 'Ödeme Yöntemi',
        card: 'Kredi Kartı',
        transfer: 'Havale / EFT',
        cod: 'Kapıda Ödeme',
      },
    },
    footer: {
      summary:
        'gümüstakilar.com — 925 ayar gümüş ve 18K altın vermeil tasarım takı koleksiyonu. İstanbul’da elde üretilir, sigortalı kargo ile gönderilir.',
      collectionsTitle: 'Koleksiyonlar',
      serviceTitle: 'Müşteri Hizmetleri & Yayınlama',
      supportLine: 'Sipariş, özel ölçü ve atölye bakımı için:',
      shippingNote: '2.500 ₺ üzeri ücretsiz sigortalı kargo · 14 gün koşulsuz iade.',
      publishGuideBtn: 'GitHub & Domain Kurulum Rehberi',
      copyrightSuffix: 'Gümüş Takılar · gümüstakilar.com',
      craftTag: '925 Ayar Gümüş · İstanbul El İşçiliği',
    },
    publish: {
      ariaLabel: 'GitHub Pages ve Alan Adı Kurulum Rehberi',
      kicker: 'Yayınlama & DNS Kurulumu',
      title: (domain) => `GitHub Pages ile ${domain} Yayına Alma`,
      closeAria: 'Rehberi kapat',
      githubUserLabel: 'GitHub Kullanıcı Adı',
      repoNameLabel: 'Repo Adı',
      domainFormatLabel: 'Alan Adı Biçimi',
      step1Title: '01. Projeyi GitHub Deposuna Yükleyin',
      step1Body:
        'Projede otomatik GitHub Pages derleme dosyası (.github/workflows/deploy.yml) ve alan adı için public/CNAME hazırdır. Kodu indirdikten sonra terminalde şu komutları çalıştırın:',
      copyCommands: 'Komutları Kopyala',
      copied: 'Kopyalandı',
      copy: 'Kopyala',
      step2Title: '02. GitHub Pages ve CNAME Ayarını Aktif Edin',
      step2BodyBefore: 'GitHub deponuzda Settings → Pages bölümüne girin. Source seçeneğini GitHub Actions olarak seçin. Custom domain kutusuna ',
      step2BodyMiddle: ' yazıp kaydedin ve ',
      step2BodyAfter: ' kutusunu işaretleyin.',
      downloadCname: 'CNAME Dosyasını İndir',
      githubDocsLink: 'GitHub Resmi Domain Dokümanı',
      step3Title: '03. Domain Sağlayıcınızda (DNS) Kayıtları Girin',
      step3Body:
        'Alan adınızı aldığınız panelde (Natro, İsimtescil, Cloudflare, GoDaddy vb.) aşağıdaki 4 adet A kaydını ve 1 adet CNAME kaydını ekleyin:',
      tableType: 'Tip',
      tableHost: 'Host / Ad',
      tableValue: 'Değer / Hedef',
      tableCopy: 'Kopyala',
      idnNote:
        'Not: Türkçe karakterli alan adları (gümüstakilar.com) DNS ve GitHub CNAME ayarlarında uluslararası Punycode karşılığı olan xn--gmstakilar-feb22c.com olarak girilmelidir.',
    },
    toastAdded: (name) => `${name} sepete eklendi`,
  },
  en: {
    brandName: 'Gümüş Takılar',
    nav: {
      collections: 'Collections',
      earrings: 'Earrings',
      necklaces: 'Necklaces',
      rings: 'Rings',
      atelier: 'Atelier',
      cart: 'Bag',
    },
    preferences: {
      themeLabel: 'Theme',
      languageLabel: 'Language',
      themes: {
        alabaster: 'Alabaster',
        obsidian: 'Obsidian',
        travertine: 'Travertine',
        slate: 'Slate',
      },
    },
    hero: {
      kicker: '925 Sterling Silver · Gold Vermeil · Istanbul',
      headline: 'Sculptural forms that disrupt perfect symmetry.',
      body: 'Gümüş Takılar unites minimalist silhouettes with unexpected asymmetry. Handcrafted by master artisans in Istanbul using 925 sterling silver and 3-micron gold vermeil.',
      ctaPrimary: 'Explore Collection',
      ctaSecondary: 'Materials & Craft',
      imageAlt: 'Editorial campaign of sculptural 925 sterling silver ear cuff and chain necklace',
    },
    catalog: {
      kicker: 'Curated Collections',
      heading: 'Contemporary Silver & Vermeil Catalog',
      searchPlaceholder: 'Search piece or collection...',
      searchAria: 'Search catalog',
      clearSearch: 'Clear search',
      currencyAria: 'Currency',
      collections: {
        all: 'All',
        boucle: 'Boucle',
        'naked-crystals': 'Naked Crystals',
        'ripped-chain': 'Ripped-Chain',
        perlum: 'Perlum',
        'klasik-925': 'Classic 925',
      },
      categories: {
        all: 'All Categories',
        earrings: 'Earrings & Ear Cuffs',
        necklaces: 'Necklaces',
        rings: 'Rings',
        bracelets: 'Bracelets',
      },
      emptyTitle: 'No pieces match your selected filters.',
      emptyBody: 'Try adjusting your search query or view all collections.',
      resetFilters: 'Reset Filters',
      addToBag: 'Add to Bag',
      silverTitle: '925 Sterling Silver',
      vermeilTitle: '18K Gold Vermeil',
      wishlistAdd: 'add to wishlist',
      wishlistRemove: 'remove from wishlist',
    },
    pdp: {
      closeAria: 'Close product details',
      finishLabel: 'Metal Finish',
      silverName: '925 Sterling Silver',
      silverDesc: 'Rhodium plated',
      vermeilName: '18K Gold Vermeil',
      vermeilDesc: '3 micron gold',
      sizeLabel: 'Size Selection',
      weightLabel: 'Weight',
      dimensionsLabel: 'Dimensions',
      addToCartPrefix: 'Add to Bag',
    },
    atelier: {
      kicker: 'gümüstakilar.com · Atelier Philosophy',
      heading: 'Not mass-produced, but shaped by hand for quiet tension.',
      body: 'Every piece brings traditional Istanbul silversmithing together with an asymmetric contemporary design language. Our jewelry is created not to overpower an outfit, but to add understated poise to its wearer.',
      imageAlt: 'Artisan silversmith workbench in Istanbul',
      pillars: [
        {
          title: '925 Silver & Rhodium',
          desc: 'Protective high-luster rhodium plating that resists tarnishing.',
        },
        {
          title: '3-Micron Vermeil',
          desc: 'Thick 18K yellow gold coating bonded over solid 925 sterling silver.',
        },
        {
          title: 'Nickel-Free',
          desc: 'All finishes are hypoallergenic and backed by a 2-year atelier care warranty.',
        },
      ],
    },
    cart: {
      ariaLabel: 'Shopping Bag',
      titleBag: 'Shopping Bag',
      titleCheckout: 'Shipping Details',
      titleReceipt: 'Order Confirmation',
      closeAria: 'Close bag',
      orderReceived: 'Order Confirmed',
      preparingPrefix: 'Preparing Shipment',
      receiptGreeting: (name) =>
        `Dear ${name}, insured packaging has begun at our Istanbul atelier.`,
      recipient: 'Recipient',
      city: 'City',
      payment: 'Payment',
      total: 'Total',
      continueShopping: 'Continue Shopping',
      emptyTitle: 'Your shopping bag is currently empty.',
      emptyBody: 'Explore our handcrafted 925 sterling silver and gold vermeil pieces.',
      backToCatalog: 'Back to Catalog',
      freeShippingUnlocked: 'You have unlocked complimentary insured shipping.',
      freeShippingRemaining: (amount) =>
        `Add ${amount} more for complimentary insured shipping.`,
      subtotal: 'Subtotal',
      shipping: 'Insured Shipping',
      free: 'Complimentary',
      checkoutBtn: 'Proceed to Checkout',
      backBtn: 'Back',
      confirmOrderBtn: 'Confirm Order',
      removeAria: 'remove',
      decreaseAria: 'Decrease quantity',
      increaseAria: 'Increase quantity',
      form: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g. Selin Demir',
        phone: 'Phone',
        city: 'City',
        address: 'Delivery Address',
        addressPlaceholder: 'Street, building, and apartment number',
        paymentMethod: 'Payment Method',
        card: 'Credit Card',
        transfer: 'Bank Transfer',
        cod: 'Cash on Delivery',
      },
    },
    footer: {
      summary:
        'gümüstakilar.com — 925 sterling silver and 18K gold vermeil jewelry collection. Handcrafted in Istanbul with insured delivery.',
      collectionsTitle: 'Collections',
      serviceTitle: 'Client Care & Deployment',
      supportLine: 'Orders, custom sizing, and atelier care:',
      shippingNote: 'Complimentary insured shipping over 2.500 ₺ · 14-day returns.',
      publishGuideBtn: 'GitHub & Domain Setup Guide',
      copyrightSuffix: 'Gümüş Takılar · gümüstakilar.com',
      craftTag: '925 Sterling Silver · Handcrafted in Istanbul',
    },
    publish: {
      ariaLabel: 'GitHub Pages and Custom Domain Setup Guide',
      kicker: 'Deployment & DNS Setup',
      title: (domain) => `Deploy ${domain} on GitHub Pages`,
      closeAria: 'Close guide',
      githubUserLabel: 'GitHub Username',
      repoNameLabel: 'Repository Name',
      domainFormatLabel: 'Domain Format',
      step1Title: '01. Push the Project to Your GitHub Repository',
      step1Body:
        'This codebase already includes the GitHub Pages workflow (.github/workflows/deploy.yml) and public/CNAME. After downloading, run these commands in your terminal:',
      copyCommands: 'Copy Commands',
      copied: 'Copied',
      copy: 'Copy',
      step2Title: '02. Enable GitHub Pages & Custom Domain',
      step2BodyBefore:
        'Open Settings → Pages in your GitHub repository. Set Source to GitHub Actions. Enter ',
      step2BodyMiddle: ' under Custom domain, save, and enable ',
      step2BodyAfter: '.',
      downloadCname: 'Download CNAME File',
      githubDocsLink: 'Official GitHub Domain Docs',
      step3Title: '03. Configure DNS Records at Your Domain Registrar',
      step3Body:
        'In your registrar DNS panel (Natro, Cloudflare, GoDaddy, etc.), add these 4 A records and 1 CNAME record:',
      tableType: 'Type',
      tableHost: 'Host / Name',
      tableValue: 'Value / Target',
      tableCopy: 'Copy',
      idnNote:
        'Note: Internationalized domains with Turkish characters (gümüstakilar.com) must use their Punycode equivalent xn--gmstakilar-feb22c.com in DNS and GitHub CNAME.',
    },
    toastAdded: (name) => `${name} added to bag`,
  },
  de: {
    brandName: 'Gümüş Takılar',
    nav: {
      collections: 'Kollektionen',
      earrings: 'Ohrringe',
      necklaces: 'Halsketten',
      rings: 'Ringe',
      atelier: 'Atelier',
      cart: 'Warenkorb',
    },
    preferences: {
      themeLabel: 'Thema',
      languageLabel: 'Sprache',
      themes: {
        alabaster: 'Alabaster',
        obsidian: 'Obsidian',
        travertine: 'Travertin',
        slate: 'Schiefer',
      },
    },
    hero: {
      kicker: '925 Sterlingsilber · Gold Vermeil · Istanbul',
      headline: 'Skulpturale Formen jenseits starrer Symmetrie.',
      body: 'Gümüş Takılar verbindet minimalistische Linienführung mit bewusster Asymmetrie. Handgefertigt von Meisterhand in Istanbul aus 925er Sterlingsilber und 3-Mikron Gold-Vermeil.',
      ctaPrimary: 'Kollektion entdecken',
      ctaSecondary: 'Material & Handwerk',
      imageAlt: 'Redaktionelle Aufnahme eines skulpturalen 925er Silber-Ear-Cuffs und einer Halskette',
    },
    catalog: {
      kicker: 'Ausgewählte Kollektionen',
      heading: 'Silber- & Vermeil-Katalog',
      searchPlaceholder: 'Schmuckstück oder Serie suchen...',
      searchAria: 'Katalog durchsuchen',
      clearSearch: 'Suche löschen',
      currencyAria: 'Währung',
      collections: {
        all: 'Alle',
        boucle: 'Boucle',
        'naked-crystals': 'Naked Crystals',
        'ripped-chain': 'Ripped-Chain',
        perlum: 'Perlum',
        'klasik-925': 'Klassik 925',
      },
      categories: {
        all: 'Alle Kategorien',
        earrings: 'Ohrringe & Ear Cuffs',
        necklaces: 'Halsketten',
        rings: 'Ringe',
        bracelets: 'Armbänder',
      },
      emptyTitle: 'Keine Stücke entsprechen Ihren Filterkriterien.',
      emptyBody: 'Ändern Sie den Suchbegriff oder setzen Sie alle Filter zurück.',
      resetFilters: 'Filter zurücksetzen',
      addToBag: 'In den Warenkorb',
      silverTitle: '925 Sterlingsilber',
      vermeilTitle: '18K Gold Vermeil',
      wishlistAdd: 'zur Wunschliste hinzufügen',
      wishlistRemove: 'von Wunschliste entfernen',
    },
    pdp: {
      closeAria: 'Produktdetails schließen',
      finishLabel: 'Veredelung',
      silverName: '925 Sterlingsilber',
      silverDesc: 'Rhodiniert',
      vermeilName: '18K Gold Vermeil',
      vermeilDesc: '3 Mikron Gold',
      sizeLabel: 'Größenauswahl',
      weightLabel: 'Gewicht',
      dimensionsLabel: 'Maße',
      addToCartPrefix: 'In den Warenkorb',
    },
    atelier: {
      kicker: 'gümüstakilar.com · Atelier-Philosophie',
      heading: 'Keine Massenware, sondern handgeformte Balance.',
      body: 'Jedes Schmuckstück verbindet traditionelle Istanbuler Silberschmiedekunst mit einer modernen, asymmetrischen Formensprache. Unsere Stücke unterstreichen die Persönlichkeit leise und präzise.',
      imageAlt: 'Werkbank eines Silberschmieds in Istanbul',
      pillars: [
        {
          title: '925 Silber & Rhodium',
          desc: 'Anlaufgeschützte Rhodinierung für dauerhaften, kühlen Glanz.',
        },
        {
          title: '3-Mikron Vermeil',
          desc: 'Dicke 18-Karat-Vergoldung auf massivem 925er Sterlingsilber.',
        },
        {
          title: 'Nickelfrei',
          desc: 'Alle Oberflächen sind hypoallergen und mit 2 Jahren Atelier-Garantie.',
        },
      ],
    },
    cart: {
      ariaLabel: 'Warenkorb',
      titleBag: 'Warenkorb',
      titleCheckout: 'Lieferadresse',
      titleReceipt: 'Bestellbestätigung',
      closeAria: 'Warenkorb schließen',
      orderReceived: 'Bestellung bestätigt',
      preparingPrefix: 'Versand wird vorbereitet',
      receiptGreeting: (name) =>
        `Vielen Dank, ${name}. Ihr versicherter Versand aus Istanbul wird vorbereitet.`,
      recipient: 'Empfänger',
      city: 'Stadt',
      payment: 'Zahlung',
      total: 'Gesamt',
      continueShopping: 'Weiter einkaufen',
      emptyTitle: 'Ihr Warenkorb ist derzeit leer.',
      emptyBody: 'Entdecken Sie handgefertigte Stücke aus 925er Sterlingsilber und Vermeil.',
      backToCatalog: 'Zum Katalog',
      freeShippingUnlocked: 'Sie erhalten kostenlosen versicherten Versand.',
      freeShippingRemaining: (amount) =>
        `Noch ${amount} bis zum kostenlosen versicherten Versand.`,
      subtotal: 'Zwischensumme',
      shipping: 'Versicherter Versand',
      free: 'Kostenlos',
      checkoutBtn: 'Zur Kasse',
      backBtn: 'Zurück',
      confirmOrderBtn: 'Bestellung abschließen',
      removeAria: 'entfernen',
      decreaseAria: 'Menge verringern',
      increaseAria: 'Menge erhöhen',
      form: {
        fullName: 'Vollständiger Name',
        fullNamePlaceholder: 'z. B. Selin Demir',
        phone: 'Telefon',
        city: 'Stadt',
        address: 'Lieferadresse',
        addressPlaceholder: 'Straße, Hausnummer, Wohnung',
        paymentMethod: 'Zahlungsart',
        card: 'Kreditkarte',
        transfer: 'Überweisung',
        cod: 'Nachnahme',
      },
    },
    footer: {
      summary:
        'gümüstakilar.com — Kollektion aus 925er Sterlingsilber und 18K Gold-Vermeil. Handgefertigt in Istanbul mit versichertem Versand.',
      collectionsTitle: 'Kollektionen',
      serviceTitle: 'Kundenservice & Publishing',
      supportLine: 'Bestellungen, Sondergrößen & Pflege:',
      shippingNote: 'Kostenloser versicherter Versand ab 2.500 ₺ · 14 Tage Rückgabe.',
      publishGuideBtn: 'GitHub & Domain Einrichtung',
      copyrightSuffix: 'Gümüş Takılar · gümüstakilar.com',
      craftTag: '925 Sterlingsilber · Handarbeit aus Istanbul',
    },
    publish: {
      ariaLabel: 'GitHub Pages und Domain Einrichtungsanleitung',
      kicker: 'Deployment & DNS-Einrichtung',
      title: (domain) => `${domain} über GitHub Pages veröffentlichen`,
      closeAria: 'Anleitung schließen',
      githubUserLabel: 'GitHub-Benutzername',
      repoNameLabel: 'Repository-Name',
      domainFormatLabel: 'Domain-Format',
      step1Title: '01. Projekt zu GitHub hochladen',
      step1Body:
        'Dieses Projekt enthält bereits die GitHub-Actions-Datei (.github/workflows/deploy.yml) und public/CNAME. Führen Sie nach dem Download folgende Befehle aus:',
      copyCommands: 'Befehle kopieren',
      copied: 'Kopiert',
      copy: 'Kopieren',
      step2Title: '02. GitHub Pages & Custom Domain aktivieren',
      step2BodyBefore:
        'Öffnen Sie Settings → Pages in Ihrem Repository. Wählen Sie GitHub Actions als Quelle, tragen Sie ',
      step2BodyMiddle: ' unter Custom domain ein und aktivieren Sie ',
      step2BodyAfter: '.',
      downloadCname: 'CNAME-Datei herunterladen',
      githubDocsLink: 'Offizielle GitHub-Domain-Doku',
      step3Title: '03. DNS-Einträge bei Ihrem Domain-Anbieter setzen',
      step3Body:
        'Fügen Sie im DNS-Panel Ihres Anbieters diese 4 A-Records und 1 CNAME-Record hinzu:',
      tableType: 'Typ',
      tableHost: 'Host / Name',
      tableValue: 'Wert / Ziel',
      tableCopy: 'Kopieren',
      idnNote:
        'Hinweis: Domains mit Umlauten (gümüstakilar.com) müssen im DNS und in GitHub CNAME im Punycode-Format xn--gmstakilar-feb22c.com eingetragen werden.',
    },
    toastAdded: (name) => `${name} zum Warenkorb hinzugefügt`,
  },
};

const PRODUCT_LOCALIZATIONS: Record<
  string,
  Record<
    Exclude<LanguageCode, 'tr'>,
    {
      name: string;
      categoryLabel: string;
      shortNote: string;
      description: string;
      tag?: string;
      sizes?: string[];
    }
  >
> = {
  'boucle-ear-set': {
    en: {
      name: 'BOUCLE Ear Set',
      categoryLabel: 'Earring & Ear Cuff Set',
      shortNote: 'Handwoven ear cuff and minimalist hoop earring duo',
      description:
        'Individually wire-woven at our Istanbul studio, the Boucle Ear Set pairs a piercing-free ergonomic ear cuff with a balanced sleek hoop for effortless asymmetric styling.',
      tag: 'Signature',
      sizes: ['One Size (Adjustable)'],
    },
    de: {
      name: 'BOUCLE Ohr-Set',
      categoryLabel: 'Ohrring & Ear-Cuff-Set',
      shortNote: 'Handgewebter Ear Cuff und schlichter Creolen-Ohrring',
      description:
        'In unserem Istanbuler Atelier von Hand geflochten: Das Boucle Set kombiniert einen bequemen Ear Cuff ohne Ohrloch mit einer klaren Creole für asymmetrische Eleganz.',
      tag: 'Signatur',
      sizes: ['Einheitsgröße (Verstellbar)'],
    },
  },
  'naked-crystals-earrings': {
    en: {
      name: 'NAKED CRYSTALS Asymmetric Earrings',
      categoryLabel: 'Drop Earrings',
      shortNote: 'Raw uncut natural quartz prisms on 925 silver bars',
      description:
        'Pairing raw unpolished crystal prisms with slender 925 sterling silver bars, these earrings refract light organically from every angle. Nickel-free and hypoallergenic.',
      tag: 'Limited Run',
      sizes: ['Standard Pair'],
    },
    de: {
      name: 'NAKED CRYSTALS Asymmetrische Ohrringe',
      categoryLabel: 'Hängeohrringe',
      shortNote: 'Unbehandelte Bergkristall-Prismen an 925er Silberstäben',
      description:
        'Rohe Naturkristalle treffen auf schlanke Stäbe aus 925er Sterlingsilber und brechen das Licht aus jedem Winkel. Nickelfrei und hypoallergen.',
      tag: 'Limitierte Auflage',
      sizes: ['Standard-Paar'],
    },
  },
  'ripped-chain-bracelet': {
    en: {
      name: 'RIPPED-CHAIN Bracelet',
      categoryLabel: 'Chain Bracelet',
      shortNote: 'Faceted heavy hand-finished 925 silver link bracelet',
      description:
        'Deconstructing industrial chain proportions into a refined sculptural silhouette, this solid 925 sterling silver bracelet anchors the wrist with architectural presence.',
    },
    de: {
      name: 'RIPPED-CHAIN Armband',
      categoryLabel: 'Gliederarmband',
      shortNote: 'Handgearbeitetes schweres 925er Silber-Gliederarmband',
      description:
        'Industrielle Kettenglieder neu interpretiert: Massives 925er Sterlingsilber mit markantem Verschluss für eine klare architektonische Präsenz am Handgelenk.',
    },
  },
  'perlum-baroque-necklace': {
    en: {
      name: 'PERLUM Baroque Pearl Necklace',
      categoryLabel: 'Pearl Necklace',
      shortNote: 'Asymmetric freshwater baroque pearls on fine silver chain',
      description:
        'Reimagining classic pearl strands, Perlum suspends unique organic freshwater baroque pearls at irregular intervals along a delicate 925 sterling silver chain.',
    },
    de: {
      name: 'PERLUM Barockperlen-Kette',
      categoryLabel: 'Perlenkette',
      shortNote: 'Asymmetrische Süßwasser-Barockperlen an feiner Silberkette',
      description:
        'Eine moderne Neuinterpretation der klassischen Perlenkette: Organische Barockperlen sitzen in unregelmäßigen Abständen an einer zarten 925er Silberkette.',
    },
  },
  'node-ear-set': {
    en: {
      name: 'NODE Sculptural Ear Set',
      categoryLabel: 'Earring & Ear Cuff Set',
      shortNote: 'Fluid knot-inspired silver sculpture hugging the ear',
      description:
        'Hand-forged from fluid sterling silver to trace the natural contour of the ear, the Node Ear Set rests securely without piercings.',
      tag: 'Atelier Pick',
      sizes: ['Left Ear', 'Right Ear', 'Full Pair'],
    },
    de: {
      name: 'NODE Skulpturales Ohr-Set',
      categoryLabel: 'Ohrring & Ear-Cuff-Set',
      shortNote: 'Fließende Knotenform aus handgeschmiedetem Silber',
      description:
        'Aus fließendem 925er Sterlingsilber von Hand an die Kontur des Ohrs angepasst – sitzt sicher und angenehm ohne Ohrloch.',
      tag: 'Atelier-Auswahl',
      sizes: ['Linkes Ohr', 'Rechtes Ohr', 'Paar-Set'],
    },
  },
  'naked-crystals-ring': {
    en: {
      name: 'NAKED CRYSTALS / PEARLS Ring',
      categoryLabel: 'Statement Ring',
      shortNote: 'Open sterling band balancing raw crystal and organic pearl',
      description:
        'An open-shank minimalist ring balancing an uncut crystal prism on one end with an organic pearl silhouette on the other.',
      sizes: ['12 (52 mm)', '14 (54 mm)', '16 (56 mm)', 'Adjustable'],
    },
    de: {
      name: 'NAKED CRYSTALS / PEARLS Ring',
      categoryLabel: 'Designerring',
      shortNote: 'Offener Silberring mit Naturkristall und Perle',
      description:
        'Ein minimalistischer offener Ring, der ein rohes Kristallprisma mit einer organischen Perlenform in spannungsvollem Gleichgewicht hält.',
      sizes: ['12 (52 mm)', '14 (54 mm)', '16 (56 mm)', 'Verstellbar'],
    },
  },
  'ripped-chain-rings-set': {
    en: {
      name: 'RIPPED-CHAIN Dual Ring Set',
      categoryLabel: 'Ring Set',
      shortNote: 'Two architectural open bands for stacked or separate wear',
      description:
        'Comprising two distinct architectural open-profile rings, this set can be stacked on one finger or worn asymmetrically across the hand.',
    },
    de: {
      name: 'RIPPED-CHAIN Zweiteiliges Ring-Set',
      categoryLabel: 'Ring-Set',
      shortNote: 'Zwei architektonische offene Ringe zum Kombinieren',
      description:
        'Bestehend aus zwei offenen Profilringen, die übereinander an einem Finger oder asymmetrisch verteilt getragen werden können.',
    },
  },
  'larmes-de-perles-earrings': {
    en: {
      name: 'LARMES DE PERLES Earrings',
      categoryLabel: 'Drop Earrings',
      shortNote: 'Asymmetric rhodium drops tipped with freshwater pearls',
      description:
        'Two delicate silver chains of contrasting lengths carry luminous baroque pearls that sway naturally with every movement.',
      sizes: ['Standard Pair'],
    },
    de: {
      name: 'LARMES DE PERLES Ohrringe',
      categoryLabel: 'Tropfenohrringe',
      shortNote: 'Asymmetrische Silberketten mit Tropfen-Barockperlen',
      description:
        'Zwei feine Silberketten unterschiedlicher Länge tragen natürliche Barockperlen, die bei jeder Bewegung sanft mitschwingen.',
      sizes: ['Standard-Paar'],
    },
  },
  'klasik-925-damla-kolye': {
    en: {
      name: 'MINIMAL DROP 925 Necklace',
      categoryLabel: 'Silver Necklace',
      shortNote: 'Rhodium-plated 925 sterling silver everyday pendant',
      description:
        'A timeless staple from the gümüstakilar.com classic 925 curation. Finished in tarnish-resistant rhodium plating for effortless daily wear.',
      tag: 'Bestseller',
    },
    de: {
      name: 'MINIMAL TROPFEN 925 Halskette',
      categoryLabel: 'Silberkette',
      shortNote: 'Rhodinierte 925er Sterlingsilber-Kette für jeden Tag',
      description:
        'Ein zeitloser Klassiker der gümüstakilar.com 925-Auswahl. Die hochwertige Rhodinierung schützt dauerhaft vor dem Anlaufen.',
      tag: 'Bestseller',
    },
  },
};

export function getLocalizedProduct(product: Product, lang: LanguageCode): Product {
  if (lang === 'tr') return product;
  const override = PRODUCT_LOCALIZATIONS[product.id]?.[lang];
  if (!override) return product;
  return {
    ...product,
    name: override.name,
    categoryLabel: override.categoryLabel,
    shortNote: override.shortNote,
    description: override.description,
    tag: override.tag ?? product.tag,
    sizes: override.sizes ?? product.sizes,
  };
}
