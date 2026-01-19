import { Component, Input } from '@angular/core';
import { Listing } from "../listing/listing";
import { CommonModule } from '@angular/common';
import { Recipe } from '../../interfaces/recipe';

@Component({
  selector: 'app-listing-container',
  imports: [CommonModule, Listing],
  templateUrl: './listing-container.html',
  styleUrl: './listing-container.css',
})
export class ListingContainer {
  @Input() recipes!: Recipe[]
}
