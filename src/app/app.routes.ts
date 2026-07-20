import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },

    {
        path: 'login',
        loadComponent: () => import('./pages/login/login').then(m => m.Login)
    },

    {
        path: 'home',
        loadComponent: () => import('./pages/home/home').then(m => m.Home)
    },

    {
        path: 'recipes',
        loadComponent: () => import('./pages/recipe-list/recipe-list').then(m => m.RecipeList)
    },

    {
        path: 'recipes/add',
        loadComponent: () => import('./pages/recipe-form/recipe-form').then(m => m.RecipeForm)
    }
];
