import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOODS, type Food } from '../menu/menu-data';
import { LanguageService } from '../../services/language.service';

@Component({
  imports: [RouterLink],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  readonly i18n = inject(LanguageService);
  readonly popular: Food[] = FOODS.slice(2, 6);

  photo(food: Food): string {
    return `https://images.unsplash.com/${food.img}?w=600`;
  }
}
