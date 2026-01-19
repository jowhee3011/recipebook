import { inject, Injectable } from '@angular/core';
import { Recipe } from '../../interfaces/recipe';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Search {  
  protected searchRecipes: Recipe[] = [];
  protected http = inject(HttpClient)

  public getResults(keyword : string) : Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`http://localhost:8080/results?q=${keyword}`)
  }
}
