import { Component, inject, OnInit } from '@angular/core';
import { ListingContainer } from '../../components/listing-container/listing-container';
import { ActivatedRoute } from '@angular/router';
import { Recipe } from '../../interfaces/recipe';
import { Observable, switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RecipeService } from '../../service/recipe-service/recipe-service';

@Component({
  selector: 'app-results',
  imports: [ListingContainer, CommonModule],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results implements OnInit {
  protected resultRecipes$!: Observable<Recipe[]>; // note $ suffix for Observable
  private route: ActivatedRoute = inject(ActivatedRoute)
  private recipeService: RecipeService = inject(RecipeService)

  ngOnInit() {
    this.resultRecipes$ = this.route.queryParams.pipe(
      switchMap(params => {
        const query = params['q']?.toLowerCase() || '';
        return this.recipeService.getByNameContaining(query);
      })
    );
  }
}