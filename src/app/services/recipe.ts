import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Recipe {
  private apiUrl = environment.apiUrl + '/recipes';

  constructor(private http: HttpClient) { }
  getRecipes() { }
  getRecipe(id: number) { }
  addRecipe(recipe: Recipe) { }
  updateRecipe(recipe: Recipe) { }
  deleteRecipe(id: number) { }
}
