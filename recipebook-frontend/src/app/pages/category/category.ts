import { Component, inject, OnInit } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { ActivatedRoute } from '@angular/router';
import { ListingContainer } from '../../components/listing-container/listing-container';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Observable, switchMap } from 'rxjs';

@Component({
  selector: 'app-category',
  imports: [ListingContainer, CommonModule],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit {
  recipes$!: Observable<Recipe[]>; // Observable for async pipe
  category: string = '';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Reactive fetch: every time the param changes, fetch recipes
    this.recipes$ = this.route.paramMap.pipe(
      switchMap(params => {
        this.category = params.get('category') ?? 'all';
        return this.http.get<Recipe[]>(`http://localhost:8080/category/${this.category}`);
      })
    );
  }
}

