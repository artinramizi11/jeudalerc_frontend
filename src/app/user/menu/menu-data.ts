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
    img: 'photo-1512621776951-a57141f2eefd',
    desc: 'Creamy burrata with fresh greens',
  },
  {
    nameKey: 'food.shrimp.name',
    descriptionKey: 'food.shrimp.description',
    name: 'Garlic Shrimp',
    cat: 'starters',
    price: 12,
    img: 'photo-1565680018434-b513d5e5fd47',
    desc: 'Shrimp cooked in garlic butter',
  },
  {
    nameKey: 'food.steak.name',
    descriptionKey: 'food.steak.description',
    name: 'Grilled Steak',
    cat: 'main',
    price: 24,
    img: 'photo-1546833999-b9f581a1996d',
    desc: 'Grilled to your liking',
  },
  {
    nameKey: 'food.pasta.name',
    descriptionKey: 'food.pasta.description',
    name: 'Pasta Alfredo',
    cat: 'main',
    price: 14,
    img: 'photo-1473093295043-cdd812d0e601',
    desc: 'Silky parmesan cream sauce',
  },
  {
    nameKey: 'food.salmon.name',
    descriptionKey: 'food.salmon.description',
    name: 'Salmon Plate',
    cat: 'main',
    price: 19,
    img: 'photo-1467003909585-2f8a72700288',
    desc: 'Seared salmon with greens',
  },
  {
    nameKey: 'food.cake.name',
    descriptionKey: 'food.cake.description',
    name: 'Chocolate Cake',
    cat: 'desserts',
    price: 7,
    img: 'photo-1578985545062-69928b1d9587',
    desc: 'Rich, dark and layered',
  },
  {
    nameKey: 'food.tiramisu.name',
    descriptionKey: 'food.tiramisu.description',
    name: 'Tiramisu',
    cat: 'desserts',
    price: 6.5,
    img: 'photo-1571877227200-a0d98ea607e9',
    desc: 'Coffee-soaked, with mascarpone',
  },
  {
    nameKey: 'food.lemonade.name',
    descriptionKey: 'food.lemonade.description',
    name: 'Fresh Lemonade',
    cat: 'drinks',
    price: 4,
    img: 'photo-1513558161293-cdaf765edfd4',
    desc: 'Squeezed lemons, served cold',
  },
];
