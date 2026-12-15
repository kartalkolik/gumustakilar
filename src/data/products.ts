import heroEditorialImg from '../assets/images/hero_osh_editorial_1797362721455.jpg';
import boucleEarSetImg from '../assets/images/product_boucle_ear_set_1797362721163.jpg';
import nakedCrystalsImg from '../assets/images/product_naked_crystals_1797362721650.jpg';
import perlumsNecklaceImg from '../assets/images/product_perlum_necklace_1797362722804.jpg';
import rippedChainImg from '../assets/images/product_ripped_chain_1797362721717.jpg';
import {CategoryId, CollectionId, CurrencyCode, Product} from '../types/jewelry';

export const COLLECTION_TABS: {id: CollectionId; label: string}[] = [
  {id: 'all', label: 'Tümü'},
  {id: 'boucle', label: 'Boucle'},
  {id: 'naked-crystals', label: 'Naked Crystals'},
  {id: 'ripped-chain', label: 'Ripped-Chain'},
  {id: 'perlum', label: 'Perlum'},
  {id: 'klasik-925', label: 'Klasik 925'},
];

export const CATEGORY_FILTERS: {id: CategoryId; label: string}[] = [
  {id: 'all', label: 'Tüm Kategoriler'},
  {id: 'earrings', label: 'Küpeler & Ear Cuff'},
  {id: 'necklaces', label: 'Kolyeler'},
  {id: 'rings', label: 'Yüzükler'},
  {id: 'bracelets', label: 'Bileklikler'},
];

export const CURRENCY_RATES: Record<
  CurrencyCode,
  {symbol: string; rate: number; locale: string}
> = {
  TRY: {symbol: '₺', rate: 1, locale: 'tr-TR'},
  USD: {symbol: '$', rate: 1 / 36.5, locale: 'en-US'},
  EUR: {symbol: '€', rate: 1 / 39.2, locale: 'de-DE'},
};

export function formatPrice(amountTry: number, currency: CurrencyCode): string {
  const config = CURRENCY_RATES[currency];
  const converted = Math.round(amountTry * config.rate);
  if (currency === 'TRY') {
    return `${converted.toLocaleString('tr-TR')} ₺`;
  }
  return `${config.symbol}${converted.toLocaleString(config.locale)}`;
}

export const PRODUCTS: Product[] = [
  {
    id: 'boucle-ear-set',
    slug: 'boucle-ear-set',
    name: 'BOUCLE Ear Set',
    collection: 'boucle',
    collectionLabel: 'Boucle',
    category: 'earrings',
    categoryLabel: 'Küpe & Ear Cuff Seti',
    priceTrySilver: 15650,
    priceTryVermeil: 17150,
    image: boucleEarSetImg,
    shortNote: 'El örgüsü ear cuff ve yalın halka küpe ikilisi',
    description:
      'İstanbul atölyemizde tel örme tekniğiyle tek tek şekillendirilen Boucle Ear Set, kulağın doğal kıvrımına oturan deliksiz bir ear cuff ve dengeli bir halka küpeden oluşur. Asimetrik kullanımıyla abartısız, heykelsi bir ifade sunar.',
    weightGrams: '9.4 g',
    dimensions: 'Halka Ø 22 mm · Cuff 14 mm',
    sizes: ['Tek Ebat (Ayarlanabilir)'],
    tag: 'İmza Seri',
  },
  {
    id: 'naked-crystals-earrings',
    slug: 'naked-crystals-earrings',
    name: 'NAKED CRYSTALS Asimetrik Küpe',
    collection: 'naked-crystals',
    collectionLabel: 'Naked Crystals',
    category: 'earrings',
    categoryLabel: 'Sallantılı Küpe',
    priceTrySilver: 17150,
    priceTryVermeil: 18950,
    image: nakedCrystalsImg,
    shortNote: 'İşlenmemiş doğal kuvars prizmalı 925 gümüş çubuk küpe',
    description:
      'Doğal kristal formlarının kesilmemiş ham dokusunu ince 925 ayar gümüş çubuklarla buluşturan Naked Crystals Küpe, ışığı her açıdan doğal biçimde kırar. Nikel içermez ve hipoalerjeniktir.',
    weightGrams: '11.2 g',
    dimensions: 'Uzunluk 48 mm',
    sizes: ['Standart Çift'],
    tag: 'Sınırlı Üretim',
  },
  {
    id: 'ripped-chain-bracelet',
    slug: 'ripped-chain-bracelet',
    name: 'RIPPED-CHAIN Bileklik',
    collection: 'ripped-chain',
    collectionLabel: 'Ripped-Chain',
    category: 'bracelets',
    categoryLabel: 'Zincir Bileklik',
    priceTrySilver: 16790,
    priceTryVermeil: 17890,
    image: rippedChainImg,
    shortNote: 'Keskin yüzeyli el yapımı kalın baklalı 925 gümüş bileklik',
    description:
      'Endüstriyel zincir formlarının parçalanıp yeniden kurgulanmasından doğan Ripped-Chain Bileklik, masif 925 ayar gümüş baklaları ve özel kilit mekanizmasıyla bilekte güçlü bir mimari duruş sergiler.',
    weightGrams: '34.8 g',
    dimensions: 'Bakla genişliği 11 mm',
    sizes: ['17 cm', '19 cm', '21 cm'],
  },
  {
    id: 'perlum-baroque-necklace',
    slug: 'perlum-baroque-necklace',
    name: 'PERLUM Barok İnci Kolye',
    collection: 'perlum',
    collectionLabel: 'Perlum',
    category: 'necklaces',
    categoryLabel: 'İncili Kolye',
    priceTrySilver: 14200,
    priceTryVermeil: 15800,
    image: perlumsNecklaceImg,
    shortNote: 'Asimetrik dizilimli tatlı su barok incileri ve ince zincir',
    description:
      'Klasik inci dizilimini tersyüz eden Perlum Kolye, her biri benzersiz forma sahip doğal barok tatlı su incilerini zarif bir 925 ayar gümüş zincir boyunca dengesiz aralıklarla taşır.',
    weightGrams: '12.6 g',
    dimensions: 'Zincir 44 cm + 4 cm uzatma',
    sizes: ['44 cm', '50 cm'],
  },
  {
    id: 'node-ear-set',
    slug: 'node-ear-set',
    name: 'NODE Heykelsi Ear Set',
    collection: 'boucle',
    collectionLabel: 'Boucle',
    category: 'earrings',
    categoryLabel: 'Küpe & Ear Cuff Seti',
    priceTrySilver: 29500,
    priceTryVermeil: 31800,
    image: heroEditorialImg,
    shortNote: 'Kulağı saran akışkan düğüm formlu gümüş kulak heykeli',
    description:
      'Tek parça akışkan gümüşün kulak anatomisine göre elle dövülmesiyle ortaya çıkan Node Ear Set, delik gerektirmeyen ergonomik kavrayışı sayesinde gün boyu konforla taşınır.',
    weightGrams: '14.5 g',
    dimensions: 'Yükseklik 38 mm',
    sizes: ['Sol Kulak', 'Sağ Kulak', 'Çift Set'],
    tag: 'Atölye Seçkisi',
  },
  {
    id: 'naked-crystals-ring',
    slug: 'naked-crystals-ring',
    name: 'NAKED CRYSTALS / PEARLS Yüzük',
    collection: 'naked-crystals',
    collectionLabel: 'Naked Crystals',
    category: 'rings',
    categoryLabel: 'Tasarım Yüzük',
    priceTrySilver: 11950,
    priceTryVermeil: 13100,
    illustration: 'crystal-ring',
    shortNote: 'Açık uçlu gümüş gövdede doğal kristal ve inci dengesi',
    description:
      'Minimalist açık uçlu gövdenin bir ucunda ham kristal prizma, diğer ucunda ise organik form taşıyan Naked Crystals Yüzük, parmakta hafif ve çarpıcı bir gerilim yaratır.',
    weightGrams: '6.8 g',
    dimensions: 'Bant kalınlığı 2.4 mm',
    sizes: ['12 (52 mm)', '14 (54 mm)', '16 (56 mm)', 'Ayarlanabilir'],
  },
  {
    id: 'ripped-chain-rings-set',
    slug: 'ripped-chain-rings-set',
    name: 'RIPPED-CHAIN İkili Yüzük Seti',
    collection: 'ripped-chain',
    collectionLabel: 'Ripped-Chain',
    category: 'rings',
    categoryLabel: 'Yüzük Seti',
    priceTrySilver: 17450,
    priceTryVermeil: 18900,
    illustration: 'ripped-ring-set',
    shortNote: 'Birlikte veya ayrı parmaklarda kullanılabilen iki parçalı set',
    description:
      'İki farklı mimari kesitli açık form yüzükten oluşan Ripped-Chain Seti, aynı parmakta üst üste ya da farklı parmaklarda asimetrik olarak kombinlenebilir.',
    weightGrams: '13.2 g',
    dimensions: 'Toplam genişlik 9 mm',
    sizes: ['12 (52 mm)', '14 (54 mm)', '16 (56 mm)', '18 (58 mm)'],
  },
  {
    id: 'larmes-de-perles-earrings',
    slug: 'larmes-de-perles-earrings',
    name: 'LARMES DE PERLES İnci Küpe',
    collection: 'perlum',
    collectionLabel: 'Perlum',
    category: 'earrings',
    categoryLabel: 'Damla Küpe',
    priceTrySilver: 13600,
    priceTryVermeil: 14950,
    illustration: 'pearl-drop',
    shortNote: 'İnce rodyum zincirden süzülen asimetrik barok inci damlaları',
    description:
      'Hareketle birlikte salınan uzunlukları farklı iki gümüş zincir ucunda doğal barok inciler taşır. Gece ve gündüz stillerine yalın bir akışkanlık katar.',
    weightGrams: '7.4 g',
    dimensions: 'Sol 42 mm · Sağ 58 mm',
    sizes: ['Standart Çift'],
  },
  {
    id: 'klasik-925-damla-kolye',
    slug: 'klasik-925-damla-kolye',
    name: 'MİNİMAL DAMLA 925 Kolye',
    collection: 'klasik-925',
    collectionLabel: 'Klasik 925',
    category: 'necklaces',
    categoryLabel: 'Gümüş Kolye',
    priceTrySilver: 3850,
    priceTryVermeil: 4450,
    illustration: 'classic-pendant',
    shortNote: 'Rodyum kaplamalı 925 ayar gümüş günlük damla kolye',
    description:
      'gümüstakilar.com klasik 925 seçkisinin en çok tercih edilen zamansız parçası. Kararmaya karşı yüksek dirençli rodyum kaplamasıyla günlük kullanımda ilk günkü parlaklığını korur.',
    weightGrams: '4.1 g',
    dimensions: 'Zincir 42 cm · Uç 12 mm',
    sizes: ['42 cm', '45 cm'],
    tag: 'Çok Satan',
  },
];
