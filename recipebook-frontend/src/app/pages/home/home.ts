import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  featuredRecipes : Recipe[] = [];

}
