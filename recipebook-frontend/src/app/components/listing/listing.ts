import { Component, inject, Input } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';;

@Component({
  selector: 'app-listing',
  imports: [],
  templateUrl: './listing.html',
  styleUrl: './listing.css',
})
export class Listing {
  @Input() recipe!: Recipe
}
