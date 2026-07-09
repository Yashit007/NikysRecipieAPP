/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Ingredient {
  id: string;
  text: string;
}

export interface Recipe {
  id: string;
  title: string;
  categoryId: string;
  ingredients: Ingredient[];
  instructions: string[];
  notes?: string;
  tags: string[];
  cookTime: string; // e.g., "30 mins"
  servings: string; // e.g., "4 servings"
  rating: number; // 1-5 stars
  favorite: boolean;
  photos: string[]; // URLs or base64 data
  layoutStyle: 'cozy-card' | 'journal-spread' | 'vintage-scrapbook';
  createdAt: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  color: string; // Tailwind accent color key (e.g., 'amber', 'sage', 'terracotta', 'rose')
  order: number;
}

export interface PantryItem {
  id: string;
  name: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  checked: boolean;
  recipeTitle?: string;
}

export type AppTheme = 'oatmeal' | 'sage' | 'rose' | 'espresso' | 'peach';
export type AppFont = 'serif' | 'sans' | 'mono';
