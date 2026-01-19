import { Component, inject, OnInit } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-details',
  imports: [CommonModule],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  recipe!: Observable<Recipe>;
  recipe_id : Number | undefined
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);

  ngOnInit() {
    this.recipe = this.route.paramMap.pipe(
      switchMap(params => {
        this.recipe_id = Number(params.get('id')) ?? 0;
        return this.http.get<Recipe>(`http://localhost:8080/recipes/${this.recipe_id}`);
      })
    );
  }
}
