import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Recipe } from '../../interfaces/recipe';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private http = inject(HttpClient)
  private apiUrl = environment.apiUrl;

  public getByCategory(category: string): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`http://${this.apiUrl}/category/${category}`)
  }

  public getByNameContaining(keyword: string): Observable<Recipe[]> {
    return this.http.get<Recipe[]>(`http://${this.apiUrl}/results?q=${keyword}`)
  }

  public getById(id: number): Observable<Recipe> {
    return this.http.get<Recipe>(`http://${this.apiUrl}/recipes/${id}`)
  }
}
