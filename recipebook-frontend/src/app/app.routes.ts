import { Routes } from '@angular/router';
import { Results } from './pages/results/results';
import { Category } from './pages/category/category';
import { Home } from './pages/home/home';
import { Notfound } from './pages/notfound/notfound';
import { Details } from './pages/details/details';

export const routes: Routes = [
    { path: '', component: Home, title: 'CraveLab' },
    { path: 'category/:category', component: Category, title: "Recipes" },
    { path: 'recipes/:id', component: Details, title: 'Recipe Details'},
    { path: 'results', component: Results, title: 'Search Results'},
     { path: '**', component: Notfound }
];
