import { Component, OnInit } from '@angular/core';
import { ListingContainer } from '../../components/listing-container/listing-container';
import { ActivatedRoute } from '@angular/router';
import { Recipe } from '../../interfaces/recipe';
import { Search } from '../../service/search/search';
import { Observable, switchMap } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-results',
  imports: [ListingContainer, CommonModule],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results implements OnInit {
  resultRecipes$!: Observable<Recipe[]>; // note $ suffix for Observable

  constructor(
    private route: ActivatedRoute, 
    private searchService: Search
  ) {}

  ngOnInit() {
    this.resultRecipes$ = this.route.queryParams.pipe(
      switchMap(params => {
        const query = params['q']?.toLowerCase() || '';
        return this.searchService.getResults(query);
      })
    );
  }
}