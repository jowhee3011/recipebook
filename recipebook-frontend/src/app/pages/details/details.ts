import { Component, inject, OnInit } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap } from 'rxjs';
import { RecipeService } from '../../service/recipe-service/recipe-service';

@Component({
  selector: 'app-details',
  imports: [CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  recipe!: Observable<Recipe>;
  recipe_id : Number | undefined;
  private route = inject(ActivatedRoute);
  private recipeService: RecipeService = inject(RecipeService)

  ngOnInit() {
    this.recipe = this.route.paramMap.pipe(
      switchMap(params => {
        this.recipe_id = Number(params.get('id')) ?? 0;
        return this.recipeService.getById(Number(this.recipe_id));
      })
    );
  }
}
