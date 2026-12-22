import { Component, computed, signal } from '@angular/core';
import { FOODS, type Food, type FoodCategory } from './menu-data';

@Component({
  imports: [],
  selector: 'app-menu',
  styleUrl: './menu.css',
  templateUrl: './menu.html',
})
export class Menu {
  readonly query = signal('');
  readonly category = signal<FoodCategory | 'all'>('all');
  readonly categories: { id: FoodCategory | 'all'; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'starters', label: 'Starters' },
    { id: 'main', label: 'Main courses' },
    { id: 'desserts', label: 'Desserts' },
    { id: 'drinks', label: 'Drinks' },
  ];

  readonly dishes = computed(() => {
    const query = this.query().trim().toLowerCase();
    const category = this.category();

    return FOODS.filter(
      (food) =>
        (category === 'all' || food.cat === category) &&
        food.name.toLowerCase().includes(query),
    );
  });

  photo(food: Food): string {
    return `https://images.unsplash.com/${food.img}?w=600`;
  }
}
