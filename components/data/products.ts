import type { ProductId } from '../../i18n/home';

/** `tone` is the product's brand colour; `on` is the readable text colour on it. */
export type Product = {
  id: ProductId;
  name: string;
  poster: string;
  href: string;
  status: 'Live' | 'Preview' | 'Building' | 'Open source';
  tone: string;
  on: string;
};

const INK = '#0f201c';

export const PRODUCTS: Product[] = [
  { id: 'tut', name: 'TUT', poster: '/thumbnails/cards/tut.webp', href: 'https://tutapp.co', status: 'Live', tone: '#f2a985', on: INK },
  { id: 'virlo', name: 'Virlo Studio', poster: '/thumbnails/cards/virlo.webp', href: 'https://virlo-studio.vercel.app', status: 'Preview', tone: '#f77fb4', on: INK },
  { id: 'ibni', name: 'IBNI', poster: '/thumbnails/cards/ibni.webp', href: 'https://ibni-v2.vercel.app', status: 'Preview', tone: '#1c4b9c', on: '#ffffff' },
  { id: 'autoleadss', name: 'AutoLeadss', poster: '/thumbnails/cards/autoleads.webp', href: 'https://autoleadss.com', status: 'Live', tone: '#ef8570', on: INK },
  { id: 'clips', name: 'AutoClipper', poster: '/thumbnails/cards/autoclipper.webp', href: '/clips', status: 'Open source', tone: '#131a2b', on: '#ffffff' },
  { id: 'be3ly', name: 'Be3ly', poster: '/thumbnails/cards/be3ly.webp', href: '/be3ly', status: 'Building', tone: '#ffd02e', on: INK },
];

export const whatsapp = (message: string) => `https://wa.me/201100054278?text=${encodeURIComponent(message)}`;
