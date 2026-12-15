export type CollectionId =
  | 'all'
  | 'boucle'
  | 'naked-crystals'
  | 'ripped-chain'
  | 'perlum'
  | 'klasik-925';

export type CategoryId =
  | 'all'
  | 'earrings'
  | 'necklaces'
  | 'rings'
  | 'bracelets';

export type MetalFinish = 'silver' | 'vermeil';

export type CurrencyCode = 'TRY' | 'USD' | 'EUR';

export type ThemeId = 'alabaster' | 'obsidian' | 'travertine' | 'slate';

export type LanguageCode = 'tr' | 'en' | 'de';

export type IllustrationVariant =
  | 'crystal-ring'
  | 'ripped-ring-set'
  | 'pearl-drop'
  | 'classic-pendant';

export interface Product {
  id: string;
  slug: string;
  name: string;
  collection: Exclude<CollectionId, 'all'>;
  collectionLabel: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  priceTrySilver: number;
  priceTryVermeil: number;
  image?: string;
  illustration?: IllustrationVariant;
  shortNote: string;
  description: string;
  weightGrams: string;
  dimensions: string;
  sizes: string[];
  tag?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  categoryLabel: string;
  finish: MetalFinish;
  size: string;
  unitPriceTry: number;
  quantity: number;
  image?: string;
  illustration?: IllustrationVariant;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'cod' | 'transfer' | 'card';
  items: CartItem[];
  subtotalTry: number;
  shippingTry: number;
  totalTry: number;
}
