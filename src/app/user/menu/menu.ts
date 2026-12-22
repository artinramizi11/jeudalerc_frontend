import { Component, computed, inject, signal } from '@angular/core';
import { FOODS, type Food, type FoodCategory } from './menu-data';
import { LanguageService } from '../../services/language.service';
import type { TranslationKey } from '../../i18n/translations';

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  readonly i18n = inject(LanguageService);
  readonly query = signal('');
  readonly category = signal<FoodCategory | 'all'>('all');
  readonly categories: { id: FoodCategory | 'all'; labelKey: TranslationKey }[] = [
    { id: 'all', labelKey: 'menu.category.all' },
    { id: 'starters', labelKey: 'menu.category.starters' },
    { id: 'main', labelKey: 'menu.category.main' },
    { id: 'desserts', labelKey: 'menu.category.desserts' },
    { id: 'drinks', labelKey: 'menu.category.drinks' },
  ];

  readonly dishes = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();
    const language = this.i18n.language() === 'fr' ? 'fr-CH' : 'en-GB';

    return FOODS.filter(
      (food) =>
        (category === 'all' || food.cat === category) &&
        `${this.i18n.translate(food.nameKey)} ${this.i18n.translate(food.descriptionKey)}`
          .toLocaleLowerCase(language)
          .includes(query.toLocaleLowerCase(language)),
    );
  });

  photo(food: Food): string {
    return `https://images.unsplash.com/${food.img}?w=600`;
  }
}
