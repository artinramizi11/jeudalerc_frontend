import type { TranslationKey } from '../../i18n/translations';

export type FoodCategory = 'starters' | 'main' | 'desserts' | 'drinks';

export interface Food {
  nameKey: TranslationKey;
  descriptionKey: TranslationKey;
  name: string;
  cat: FoodCategory;
  price: number;
  img: string;
  desc: string;
}

export const FOODS: Food[] = [
  {
    nameKey: 'food.burrata.name',
    descriptionKey: 'food.burrata.description',
    name: 'Burrata Salad',
    cat: 'starters',
    price: 8.5,
    img: 'images/jeu-de-larc-image-1.jpg',
    desc: 'Creamy burrata with fresh greens',
  },
  {
    nameKey: 'food.shrimp.name',
    descriptionKey: 'food.shrimp.description',
    name: 'Garlic Shrimp',
    cat: 'starters',
    price: 12,
    img: 'images/jeu-de-larc-image-2.jpg',
    desc: 'Shrimp cooked in garlic butter',
  },
  {
    nameKey: 'food.steak.name',
    descriptionKey: 'food.steak.description',
    name: 'Filet de bœuf aux truffes fraîches',
    cat: 'main',
    price: 24,
    img: 'images/jeu-de-larc-image-3.jpg',
    desc: 'Grilled to your liking',
  },
  {
    nameKey: 'food.pasta.name',
    descriptionKey: 'food.pasta.description',
    name: 'Truffes noires fraîches',
    cat: 'main',
    price: 14,
    img: 'images/jeu-de-larc-image-4.jpg',
    desc: 'Silky parmesan cream sauce',
  },
  {
    nameKey: 'food.salmon.name',
    descriptionKey: 'food.salmon.description',
    name: 'Soupe à l’oignon en croûte feuilletée',
    cat: 'main',
    price: 19,
    img: 'images/jeu-de-larc-image-5.jpg',
    desc: 'Seared salmon with greens',
  },
  {
    nameKey: 'food.cake.name',
    descriptionKey: 'food.cake.description',
    name: 'Purée de pommes de terre à la truffe noire',
    cat: 'main',
    price: 12,
    img: 'images/jeu-de-larc-image-6.jpg',
    desc: 'Délicate purée de pommes de terre à la texture onctueuse et veloutée, sublimée par de fines lamelles de truffe noire fraîche.',
  },
];
