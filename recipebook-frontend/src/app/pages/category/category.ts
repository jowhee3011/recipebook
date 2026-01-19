import { Component, Inject, inject, OnInit } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { ActivatedRoute } from '@angular/router';
import { ListingContainer } from '../../components/listing-container/listing-container';
import { CommonModule } from '@angular/common';
import { Observable, switchMap } from 'rxjs';
import { RecipeService } from '../../service/recipe-service/recipe-service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-category',
  imports: [ListingContainer, CommonModule],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {
  protected recipes$!: Observable<Recipe[]>; // Observable for async pipe
  protected category: string = '';
  private route: ActivatedRoute = inject(ActivatedRoute)
  private recipeService: RecipeService = inject(RecipeService)

  ngOnInit() {
    // Reactive fetch: every time the param changes, fetch recipes
    this.recipes$ = this.route.paramMap.pipe(
      switchMap(params => {
        this.category = params.get('category') ?? 'all';
        return this.recipeService.getByCategory(this.category);
      })
    );
  }
}

