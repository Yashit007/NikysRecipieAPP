/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Search, Plus, Heart, Star, Sparkles, ArrowLeft, Clock,
  BookOpen, Check, ChevronDown, Trash2, Edit2, Coffee, Flame,
  AlertCircle, Sparkle, Tag, Info, Trash, PlusCircle, CheckCircle2,
  ChefHat, ChevronUp, RefreshCw
} from 'lucide-react';
import { Recipe, Category, PantryItem, Ingredient } from './types';

// Preset illustrations for recipes
const PRESET_PHOTOS = [
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=60', // Baking bread
  'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=60', // Sweet cookies
  'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=60', // Fresh salad
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=60', // Cozy bowl / soup
  'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&auto=format&fit=crop&q=60', // Warm pastry / cake
  'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&auto=format&fit=crop&q=60', // Plated meal
  'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=60', // Rustic pizza / flatbread
  'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&auto=format&fit=crop&q=60'  // Harvest fruits / tea
];

// Safe storage wrapper to prevent iframe cookies/storage SecurityErrors
const safeLocalStorage = {
  getItem(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn("Storage access denied:", e);
      return null;
    }
  },
  setItem(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn("Storage write denied:", e);
    }
  }
};

export default function App() {
  // --- STATE ---
  
  // Default dark espresso colors mapped globally
  const colors = {
    baseBg: 'bg-[#211B13] text-[#F4EDD8]',
    cardBg: 'bg-[#2C2417] border-[#423724]',
    accentBg: 'bg-[#E0CA94] hover:bg-[#CBAE6F] text-[#211B13]',
    accentText: 'text-[#E0CA94]',
    inputBg: 'bg-[#382D1E] border-[#423724] text-[#F4EDD8] focus:ring-[#E0CA94]/30 focus:border-[#E0CA94]',
    borderTheme: 'border-[#423724]'
  };

  // Categories list
  const [categories, setCategories] = useState<Category[]>(() => {
    const saved = safeLocalStorage.getItem('cozy-categories');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'cat-all', name: 'All Recipes', icon: 'BookOpen', color: 'amber', order: 0 },
      { id: 'cat-baking', name: 'Baking Room', icon: 'Flame', color: 'amber', order: 1 },
      { id: 'cat-savory', name: 'Cozy Meals', icon: 'Coffee', color: 'amber', order: 2 },
      { id: 'cat-sweets', name: 'Sweet Treats', icon: 'Sparkles', color: 'amber', order: 3 }
    ];
  });

  // Recipes list
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = safeLocalStorage.getItem('cozy-recipes');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 'recipe-cinnamon-rolls',
        title: "Grandma's Cinnamon Rolls",
        categoryId: 'cat-baking',
        ingredients: [
          { id: '1', text: "3 cups flour" },
          { id: '2', text: "1 packet dry yeast" },
          { id: '3', text: "1/4 cup sugar" },
          { id: '4', text: "1/2 cup warm milk" },
          { id: '5', text: "1/4 cup butter" },
          { id: '6', text: "1 egg" },
          { id: '7', text: "2 tbsp cinnamon" }
        ],
        instructions: [
          "Dissolve yeast in warm milk with a pinch of sugar. Let bloom for 5 mins.",
          "Stir in flour, remaining sugar, melted butter, and egg. Knead into a soft dough.",
          "Let rise in a cozy corner for 1 hour until doubled in size.",
          "Roll flat, spread butter lovingly, and dust heavily with cinnamon and sugar.",
          "Roll tightly, cut into rounds, and place in a buttered baking dish.",
          "Bake at 350°F (175°C) for 25 minutes until golden brown."
        ],
        notes: "A timeless heirloom baking recipe that fills the entire kitchen with aromatic warmth.",
        tags: ["Baking", "Sweet", "Classic"],
        cookTime: "45 mins",
        servings: "12 rolls",
        rating: 5,
        favorite: true,
        photos: [PRESET_PHOTOS[0]],
        layoutStyle: 'cozy-card',
        createdAt: Date.now() - 100000
      },
      {
        id: 'recipe-tomato-soup',
        title: "Rustic Roasted Tomato Soup",
        categoryId: 'cat-savory',
        ingredients: [
          { id: '1', text: "2 lbs ripe tomatoes" },
          { id: '2', text: "4 cloves garlic" },
          { id: '3', text: "2 tbsp olive oil" },
          { id: '4', text: "1 cup vegetable broth" },
          { id: '5', text: "1/2 cup heavy cream" }
        ],
        instructions: [
          "Toss tomatoes and garlic in olive oil, then roast in a hot oven until charred.",
          "Transfer everything into a vintage soup pot with the vegetable broth.",
          "Simmer gently for 15 minutes, then blend until silky smooth.",
          "Pour in heavy cream and stir slowly over low heat. Season to taste."
        ],
        notes: "The ultimate comforting meal, particularly wonderful when paired with a hot grilled cheese sandwich.",
        tags: ["Soup", "Cozy", "Dinner"],
        cookTime: "35 mins",
        servings: "4 bowls",
        rating: 5,
        favorite: true,
        photos: [PRESET_PHOTOS[3]],
        layoutStyle: 'cozy-card',
        createdAt: Date.now() - 50000
      }
    ];
  });

  // Pantry ingredients (dynamic availability checking)
  const [pantry, setPantry] = useState<PantryItem[]>(() => {
    const saved = safeLocalStorage.getItem('cozy-pantry');
    return saved ? JSON.parse(saved) : [
      { id: 'p1', name: 'flour' },
      { id: 'p2', name: 'butter' },
      { id: 'p3', name: 'sugar' },
      { id: 'p4', name: 'egg' },
      { id: 'p5', name: 'garlic' }
    ];
  });

  // Navigation & filtering states
  const [currentView, setCurrentView] = useState<'home' | 'recipe-detail' | 'recipe-edit'>('home');
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const [editingRecipe, setEditingRecipe] = useState<Partial<Recipe> | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('cat-all');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  // New item inputs
  const [newPantryInput, setNewPantryInput] = useState('');
  const [isPantryExpanded, setIsPantryExpanded] = useState(true);
  const [isRecipesYouCanMakeExpanded, setIsRecipesYouCanMakeExpanded] = useState(false);

  // Substitution state
  const [activeMissingIngredient, setActiveMissingIngredient] = useState<string | null>(null);
  const [substitutionSuggestions, setSubstitutionSuggestions] = useState<any[]>([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Checked ingredients inside an active recipe cooking session
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});

  // Feedback notifications
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // --- PERSISTENCE ---
  useEffect(() => {
    safeLocalStorage.setItem('cozy-categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    safeLocalStorage.setItem('cozy-recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    safeLocalStorage.setItem('cozy-pantry', JSON.stringify(pantry));
  }, [pantry]);

  // Toast Helper
  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // --- CORE UTILITIES ---
  
  // Smart substring check to verify if a recipe ingredient is in the user's pantry
  const isIngredientInPantry = (ingredientText: string): boolean => {
    const textLower = ingredientText.toLowerCase();
    return pantry.some(p => {
      const pName = p.name.toLowerCase().trim();
      if (!pName) return false;
      // Exact word boundaries or clean substring matches
      return textLower.includes(pName);
    });
  };

  // Counting missing ingredients for any recipe card badge
  const getMissingCount = (recipe: Recipe): number => {
    let count = 0;
    recipe.ingredients.forEach(ing => {
      if (!isIngredientInPantry(ing.text)) {
        count++;
      }
    });
    return count;
  };

  // --- ACTION HANDLERS ---
  
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setRecipes(recipes.map(r => r.id === id ? { ...r, favorite: !r.favorite } : r));
    showNotification('Recipe priority updated!');
  };

  const handleDeleteRecipe = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Delete this cherished recipe from your book?')) {
      setRecipes(recipes.filter(r => r.id !== id));
      if (selectedRecipeId === id) {
        setSelectedRecipeId(null);
        setCurrentView('home');
      }
      showNotification('Recipe removed successfully.');
    }
  };

  // Pantry handlers
  const handleAddPantryItem = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newPantryInput.trim()) return;
    const cleanItem = newPantryInput.trim().toLowerCase();
    if (pantry.some(p => p.name.toLowerCase() === cleanItem)) {
      showNotification('Ingredient already listed in pantry.', 'info');
      setNewPantryInput('');
      return;
    }
    const newItem: PantryItem = {
      id: `pantry-${Date.now()}`,
      name: cleanItem
    };
    setPantry([...pantry, newItem]);
    setNewPantryInput('');
    showNotification(`Stocked ${cleanItem} into pantry.`);
  };

  const handleRemovePantryItem = (id: string) => {
    setPantry(pantry.filter(p => p.id !== id));
    showNotification('Pantry stock updated.');
  };

  // Edit / Create recipe
  const handleStartCreateRecipe = () => {
    setEditingRecipe({
      title: '',
      categoryId: activeCategoryId !== 'cat-all' ? activeCategoryId : (categories[1]?.id || ''),
      ingredients: [{ id: '1', text: '' }],
      instructions: [''],
      tags: [],
      cookTime: '',
      servings: '',
      rating: 5,
      favorite: false,
      photos: [],
      layoutStyle: 'cozy-card'
    });
    setCurrentView('recipe-edit');
  };

  const handleStartEditRecipe = (recipe: Recipe) => {
    setEditingRecipe({ ...recipe });
    setCurrentView('recipe-edit');
  };

  const handleSaveRecipe = () => {
    if (!editingRecipe || !editingRecipe.title?.trim()) {
      showNotification('Please enter a recipe title.', 'error');
      return;
    }
    const cleanIngredients = (editingRecipe.ingredients || []).filter(i => i.text.trim() !== '');
    const cleanInstructions = (editingRecipe.instructions || []).filter(step => step.trim() !== '');

    if (cleanIngredients.length === 0) {
      showNotification('Please list at least one ingredient.', 'error');
      return;
    }

    const finalRecipe: Recipe = {
      id: editingRecipe.id || `recipe-${Date.now()}`,
      title: editingRecipe.title.trim(),
      categoryId: editingRecipe.categoryId || 'cat-baking',
      ingredients: cleanIngredients,
      instructions: cleanInstructions.length > 0 ? cleanInstructions : ['Serve and enjoy!'],
      notes: editingRecipe.notes || '',
      tags: editingRecipe.tags || [],
      cookTime: editingRecipe.cookTime || '30 mins',
      servings: editingRecipe.servings || '4 servings',
      rating: editingRecipe.rating || 5,
      favorite: !!editingRecipe.favorite,
      photos: editingRecipe.photos || [],
      layoutStyle: 'cozy-card',
      createdAt: editingRecipe.createdAt || Date.now()
    };

    if (editingRecipe.id) {
      setRecipes(recipes.map(r => r.id === finalRecipe.id ? finalRecipe : r));
      showNotification('Recipe journal entry updated!');
    } else {
      setRecipes([finalRecipe, ...recipes]);
      showNotification('New recipe added to your journal!');
    }

    setSelectedRecipeId(finalRecipe.id);
    setCurrentView('recipe-detail');
    setEditingRecipe(null);
  };

  // Substitution fetch logic
  const handleQuerySubstitution = async (ingredientText: string, recipeTitle: string) => {
    setActiveMissingIngredient(ingredientText);
    setIsAiLoading(true);
    setAiError(null);
    setSubstitutionSuggestions([]);

    try {
      const response = await fetch('/api/gemini/substitutions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          missingIngredient: ingredientText,
          recipeTitle: recipeTitle,
          availablePantry: pantry.map(p => p.name)
        })
      });

      if (!response.ok) {
        throw new Error('Failed to load cozy substitutions from our culinary server.');
      }

      const data = await response.json();
      setSubstitutionSuggestions(data);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'Error compiling substitutions.');
      // Fallback suggestions
      setSubstitutionSuggestions([
        {
          substitute: 'Culinary Alternative',
          ratio: '1:1 ratio',
          whyItWorks: 'A classic backup. Check standard pantry volumes or similar liquid-to-solid densities.'
        }
      ]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // Filter recipes based on search + categories + favorites
  const filteredRecipes = recipes.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          r.ingredients.some(i => i.text.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (r.tags || []).some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = activeCategoryId === 'cat-all' || r.categoryId === activeCategoryId;
    const matchesFavorite = !favoritesOnly || r.favorite;

    return matchesSearch && matchesCategory && matchesFavorite;
  });

  const activeRecipe = recipes.find(r => r.id === selectedRecipeId);

  return (
    <div className={`min-h-screen font-mono ${colors.baseBg} selection:bg-[#E0CA94] selection:text-[#211B13]`}>
      
      {/* Toast notifications */}
      {notification && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 max-w-sm w-11/12 bg-[#2C2417] border border-[#E0CA94] p-3 shadow-2xl text-xs rounded flex items-center space-x-2 animate-fade-in text-[#F4EDD8]">
          <Sparkle className="w-4 h-4 text-[#E0CA94] shrink-0 animate-spin" />
          <p className="flex-1 font-mono">{notification.message}</p>
        </div>
      )}

      {/* Main viewport frame layout to ensure gorgeous mobile aesthetic on all displays */}
      <div className="max-w-md mx-auto min-h-screen flex flex-col bg-[#211B13] shadow-2xl border-x border-[#423724] relative overflow-hidden pb-12">
        
        {/* VIEW 1: HOME PANEL */}
        {currentView === 'home' && (
          <div className="flex-1 flex flex-col p-4 space-y-4 animate-fade-in">
            
            {/* Header branding (only header - no large intro cards or text headers) */}
            <header className="flex items-center justify-between border-b border-[#423724] pb-3" id="home-header">
              <div className="flex items-center space-x-2">
                <Coffee className="w-5 h-5 text-[#E0CA94]" />
                <span className="text-sm font-semibold tracking-widest text-[#E0CA94]">COZY KITCHEN</span>
              </div>
              <button
                onClick={handleStartCreateRecipe}
                className="flex items-center space-x-1 px-3 py-1.5 bg-[#E0CA94] hover:bg-[#CBAE6F] text-[#211B13] rounded text-xs font-bold transition-all active:scale-95"
                id="btn-add-recipe"
              >
                <Plus className="w-4 h-4" />
                <span>NEW</span>
              </button>
            </header>

            {/* Filter controls */}
            <div className="space-y-3" id="filters-container">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#A0927C]" />
                <input
                  type="text"
                  placeholder="Search recipes, tags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs rounded bg-[#2C2417] border border-[#423724] text-[#F4EDD8] placeholder-[#706450] focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                  id="search-input"
                />
              </div>

              {/* Categories row */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none" id="categories-tabs">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`px-3 py-1 rounded text-xs shrink-0 transition-all border ${
                      activeCategoryId === cat.id
                        ? 'bg-[#E0CA94]/15 text-[#E0CA94] border-[#E0CA94]'
                        : 'bg-[#2C2417] border-[#423724] text-[#A0927C] hover:text-[#F4EDD8]'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Recipes Grid/List - Clean & highly touch-responsive */}
            <main className="flex-1 space-y-4 overflow-y-auto" id="recipe-list">
              {filteredRecipes.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-[#423724] rounded-lg p-4">
                  <ChefHat className="w-8 h-8 text-[#706450] mx-auto mb-2" />
                  <p className="text-xs text-[#A0927C]">No matching recipes tucked away here.</p>
                </div>
              ) : (
                filteredRecipes.map((recipe) => {
                  const missingCount = getMissingCount(recipe);
                  return (
                    <article
                      key={recipe.id}
                      onClick={() => {
                        setSelectedRecipeId(recipe.id);
                        setCheckedIngredients({});
                        setCurrentView('recipe-detail');
                      }}
                      className="group bg-[#2C2417] border border-[#423724] rounded-lg overflow-hidden cursor-pointer hover:border-[#E0CA94]/40 transition-all active:scale-[0.99]"
                    >
                      {recipe.photos?.[0] && (
                        <div className="h-28 w-full overflow-hidden relative border-b border-[#423724]">
                          <img
                            src={recipe.photos[0]}
                            alt={recipe.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover opacity-90"
                          />
                          <button
                            onClick={(e) => handleToggleFavorite(recipe.id, e)}
                            className="absolute top-2 right-2 p-1.5 rounded-full bg-[#211B13]/80 backdrop-blur-sm border border-[#423724] text-[#F4EDD8] hover:text-red-400 transition-all"
                          >
                            <Heart className={`w-4 h-4 ${recipe.favorite ? 'fill-red-400 text-red-400' : ''}`} />
                          </button>
                        </div>
                      )}

                      <div className="p-3 space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <h2 className="text-sm font-bold text-[#F4EDD8] group-hover:text-[#E0CA94] transition-colors leading-tight">
                            {recipe.title}
                          </h2>
                          {!recipe.photos?.[0] && (
                            <button
                              onClick={(e) => handleToggleFavorite(recipe.id, e)}
                              className="p-1 text-[#706450] hover:text-red-400 transition-colors"
                            >
                              <Heart className={`w-4 h-4 ${recipe.favorite ? 'fill-red-400 text-red-400' : ''}`} />
                            </button>
                          )}
                        </div>

                        {/* Badges/Meta */}
                        <div className="flex flex-wrap items-center gap-2 text-[10px] text-[#A0927C]">
                          <span className="flex items-center space-x-1">
                            <Clock className="w-3 h-3 text-[#E0CA94]" />
                            <span>{recipe.cookTime}</span>
                          </span>
                          <span>•</span>
                          <span>{recipe.servings}</span>
                          <span>•</span>
                          <span className="flex items-center text-amber-400">
                            {Array.from({ length: recipe.rating }).map((_, i) => (
                              <Star key={i} className="w-2.5 h-2.5 fill-current" />
                            ))}
                          </span>
                        </div>

                        {/* Ingredients Availability Summary Indicator */}
                        <div className="pt-2 border-t border-[#423724]/60 flex items-center justify-between">
                          <span className="text-[10px] text-[#A0927C]">
                            {recipe.ingredients.length} total ingredients
                          </span>
                          {missingCount === 0 ? (
                            <span className="text-[9px] px-2 py-0.5 bg-emerald-950/40 text-emerald-400 border border-emerald-900/60 rounded">
                              ✓ fully stocked
                            </span>
                          ) : (
                            <span className="text-[9px] px-2 py-0.5 bg-amber-950/30 text-amber-400 border border-amber-900/40 rounded">
                              {missingCount} missing
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </main>

            {/* DEDICATED PANTRY PANEL (Embedded directly on the homepage - no separate navigation bar) */}
            <section className="border border-[#423724] bg-[#2C2417] rounded-lg p-3 space-y-3" id="homepage-pantry-section">
              <button
                onClick={() => setIsPantryExpanded(!isPantryExpanded)}
                className="w-full flex items-center justify-between text-xs font-bold text-[#E0CA94] pb-1 border-b border-[#423724]"
              >
                <div className="flex items-center space-x-2">
                  <ChefHat className="w-4 h-4 text-[#E0CA94]" />
                  <span>MY PANTRY INVENTORY</span>
                </div>
                <div className="flex items-center space-x-1 text-[10px] text-[#A0927C]">
                  <span>{pantry.length} items</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isPantryExpanded ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {isPantryExpanded && (
                <div className="space-y-3 animate-fade-in">
                  <form onSubmit={handleAddPantryItem} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add stock (e.g. eggs, sugar, flour)..."
                      value={newPantryInput}
                      onChange={(e) => setNewPantryInput(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-xs bg-[#382D1E] border border-[#423724] text-[#F4EDD8] placeholder-[#706450] rounded focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                    />
                    <button
                      type="submit"
                      className="px-3 bg-[#E0CA94] hover:bg-[#CBAE6F] text-[#211B13] rounded text-xs font-bold transition-all active:scale-95"
                    >
                      ADD
                    </button>
                  </form>

                  {pantry.length === 0 ? (
                    <p className="text-[10px] text-[#A0927C] text-center py-2">Pantry is empty. Stock items to check recipe ingredients automatically.</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                      {pantry.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] bg-[#211B13] border border-[#423724] text-[#F4EDD8]"
                        >
                          <span>{item.name}</span>
                          <button
                            type="button"
                            onClick={() => handleRemovePantryItem(item.id)}
                            className="text-[#706450] hover:text-red-400 text-xs pl-0.5"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* RECIPES YOU CAN MAKE SECTION */}
            <section className="border border-[#423724] bg-[#2C2417] rounded-lg p-3 space-y-3" id="homepage-makeable-recipes-section">
              <button
                onClick={() => setIsRecipesYouCanMakeExpanded(!isRecipesYouCanMakeExpanded)}
                className="w-full flex items-center justify-between text-xs font-bold text-[#E0CA94] pb-1 border-b border-[#423724]"
              >
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-[#E0CA94]" />
                  <span>RECIPES YOU CAN MAKE</span>
                </div>
                <div className="flex items-center space-x-1 text-[10px] text-[#A0927C]">
                  <span>{recipes.filter(r => getMissingCount(r) === 0).length} ready</span>
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isRecipesYouCanMakeExpanded ? 'rotate-180' : ''}`} />
                </div>
              </button>

              {isRecipesYouCanMakeExpanded && (
                <div className="space-y-4 pt-1 animate-fade-in text-xs">
                  {/* Category 1: Fully matching recipes */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-semibold text-[#E0CA94] tracking-wider uppercase">
                      Ready to Make (0 missing)
                    </h4>
                    {recipes.filter(r => getMissingCount(r) === 0).length === 0 ? (
                      <p className="text-[10px] text-[#706450] italic pl-1">
                        Stock your pantry to unlock recipes you can cook right away!
                      </p>
                    ) : (
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {recipes.filter(r => getMissingCount(r) === 0).map(r => (
                          <div
                            key={r.id}
                            onClick={() => {
                              setSelectedRecipeId(r.id);
                              setCheckedIngredients({});
                              setCurrentView('recipe-detail');
                            }}
                            className="p-2 rounded bg-[#211B13] border border-[#423724] hover:border-[#E0CA94]/40 cursor-pointer flex items-center justify-between transition-all active:scale-[0.98]"
                          >
                            <span className="font-bold text-[#F4EDD8] truncate max-w-[180px]">{r.title}</span>
                            <span className="text-[9px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/40 px-1.5 py-0.5 rounded shrink-0">
                              Ready to cook
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Light dividing line */}
                  <div className="border-t border-[#423724]/60 my-2" />

                  {/* Category 2: More recipes where they require ingredients */}
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-semibold text-[#A0927C] tracking-wider uppercase">
                      More Recipes (Requires ingredients)
                    </h4>
                    {recipes.filter(r => getMissingCount(r) > 0).length === 0 ? (
                      <p className="text-[10px] text-[#706450] italic pl-1">
                        No other recipes in your catalog.
                      </p>
                    ) : (
                      <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                        {recipes.filter(r => getMissingCount(r) > 0).map(r => {
                          const missing = getMissingCount(r);
                          return (
                            <div
                              key={r.id}
                              onClick={() => {
                                setSelectedRecipeId(r.id);
                                setCheckedIngredients({});
                                setCurrentView('recipe-detail');
                              }}
                              className="p-2 rounded bg-[#211B13] border border-[#423724]/60 hover:border-[#E0CA94]/40 cursor-pointer flex items-center justify-between transition-all active:scale-[0.98]"
                            >
                              <span className="text-[#A0927C] font-semibold truncate max-w-[180px]">{r.title}</span>
                              <span className="text-[9px] text-amber-400 bg-amber-950/20 border border-amber-900/30 px-1.5 py-0.5 rounded shrink-0">
                                {missing} missing
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>

          </div>
        )}

        {/* VIEW 2: RECIPE DETAIL */}
        {currentView === 'recipe-detail' && activeRecipe && (
          <div className="flex-1 flex flex-col p-4 space-y-4 animate-fade-in overflow-y-auto">
            
            {/* Header back & edit bar */}
            <header className="flex items-center justify-between border-b border-[#423724] pb-2" id="detail-header">
              <button
                onClick={() => {
                  setCurrentView('home');
                  setSelectedRecipeId(null);
                  setActiveMissingIngredient(null);
                }}
                className="flex items-center space-x-1.5 text-xs text-[#A0927C] hover:text-[#F4EDD8] transition-colors"
                id="btn-back-home"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>BACK</span>
              </button>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => handleStartEditRecipe(activeRecipe)}
                  className="p-1 text-[#A0927C] hover:text-[#E0CA94] transition-colors"
                  title="Edit Recipe"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={(e) => handleDeleteRecipe(activeRecipe.id, e)}
                  className="p-1 text-[#A0927C] hover:text-red-400 transition-colors"
                  title="Delete Recipe"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Recipe Book Page Display */}
            <article className="space-y-4">
              
              {/* Photo representation */}
              {activeRecipe.photos?.[0] && (
                <div className="h-40 w-full overflow-hidden rounded-lg border border-[#423724] relative bg-[#2C2417]">
                  <img
                    src={activeRecipe.photos[0]}
                    alt={activeRecipe.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#211B13] via-transparent to-transparent opacity-60" />
                </div>
              )}

              {/* Title and Rating */}
              <div className="space-y-1">
                <h1 className="text-lg font-bold text-[#F4EDD8] tracking-tight">{activeRecipe.title}</h1>
                
                <div className="flex items-center justify-between text-xs text-[#A0927C]">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-[#E0CA94]" />
                    <span>Cooks in: {activeRecipe.cookTime}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <span>Servings: {activeRecipe.servings}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 text-amber-400 text-xs">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < activeRecipe.rating ? 'fill-current' : 'text-[#423724]'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Notes */}
              {activeRecipe.notes && (
                <div className="text-xs text-[#A0927C] border-l-2 border-[#E0CA94] pl-3 italic py-1 bg-[#2C2417]/30 rounded-r">
                  {activeRecipe.notes}
                </div>
              )}

              {/* Ingredients list with pantry indicators & live AI substitution */}
              <section className="space-y-2">
                <h3 className="text-xs font-bold text-[#E0CA94] tracking-wider uppercase border-b border-[#423724] pb-1">
                  Ingredients
                </h3>
                
                <div className="space-y-1.5">
                  {activeRecipe.ingredients.map((ing) => {
                    const available = isIngredientInPantry(ing.text);
                    const isChecked = checkedIngredients[ing.id];
                    return (
                      <div
                        key={ing.id}
                        className={`flex items-start justify-between p-2 rounded text-xs transition-colors ${
                          isChecked ? 'bg-[#2C2417]/30 text-[#706450]' : 'bg-[#2C2417]'
                        }`}
                      >
                        <div className="flex items-start space-x-2.5 flex-1 min-w-0 mr-2">
                          <button
                            onClick={() => setCheckedIngredients({
                              ...checkedIngredients,
                              [ing.id]: !isChecked
                            })}
                            className="mt-0.5 shrink-0 text-[#E0CA94] hover:text-[#CBAE6F]"
                          >
                            {isChecked ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 fill-emerald-950/20" />
                            ) : (
                              <div className="w-4 h-4 rounded border border-[#423724]" />
                            )}
                          </button>
                          
                          <span className={`break-words ${isChecked ? 'line-through' : ''}`}>
                            {ing.text}
                          </span>
                        </div>

                        {/* Inventory Check */}
                        <div className="flex items-center space-x-1.5 shrink-0">
                          {available ? (
                            <span className="text-[9px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/60 px-1.5 py-0.5 rounded">
                              stocked
                            </span>
                          ) : (
                            <button
                              onClick={() => handleQuerySubstitution(ing.text, activeRecipe.title)}
                              className="text-[9px] text-amber-400 bg-amber-950/30 border border-amber-900/40 px-2 py-0.5 rounded hover:bg-[#E0CA94]/20 active:scale-95 transition-all flex items-center space-x-1 cursor-pointer"
                              title="Ask AI for cozy substitutions"
                            >
                              <Sparkles className="w-2.5 h-2.5 text-[#E0CA94] shrink-0" />
                              <span>missing</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* DYNAMIC AI SUBSTITUTIONS PANEL */}
              {activeMissingIngredient && (
                <section className="bg-[#2C2417] border border-[#E0CA94] rounded-lg p-3 space-y-3 animate-fade-in relative">
                  <div className="flex items-center justify-between text-xs font-bold border-b border-[#423724] pb-1.5">
                    <div className="flex items-center space-x-2 text-[#E0CA94]">
                      <Sparkles className="w-4 h-4 text-[#E0CA94] shrink-0 animate-pulse" />
                      <span>AI Substitutions for:</span>
                    </div>
                    <button
                      onClick={() => {
                        setActiveMissingIngredient(null);
                        setSubstitutionSuggestions([]);
                      }}
                      className="text-[#A0927C] hover:text-[#F4EDD8] text-xs font-semibold"
                    >
                      CLOSE ×
                    </button>
                  </div>
                  
                  <div className="text-xs font-semibold italic text-[#E0CA94] break-words">
                    "{activeMissingIngredient}"
                  </div>

                  {isAiLoading ? (
                    <div className="flex flex-col items-center justify-center py-4 space-y-2">
                      <RefreshCw className="w-5 h-5 text-[#E0CA94] animate-spin" />
                      <p className="text-[10px] text-[#A0927C]">Consulting the ancient culinary logs...</p>
                    </div>
                  ) : aiError ? (
                    <div className="text-[10px] text-red-400 p-2 bg-red-950/20 border border-red-900/40 rounded flex items-start space-x-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <p>{aiError}</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {substitutionSuggestions.map((sub, idx) => (
                        <div key={idx} className="bg-[#211B13] border border-[#423724] p-2.5 rounded space-y-1">
                          <div className="flex justify-between items-center text-xs font-bold text-[#E0CA94]">
                            <span>{sub.substitute}</span>
                            <span className="text-[10px] px-1.5 bg-[#423724] text-[#F4EDD8] rounded">{sub.ratio}</span>
                          </div>
                          <p className="text-[10px] text-[#A0927C] leading-normal">{sub.whyItWorks}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              )}

              {/* Cooking Instructions */}
              <section className="space-y-2">
                <h3 className="text-xs font-bold text-[#E0CA94] tracking-wider uppercase border-b border-[#423724] pb-1">
                  Instructions
                </h3>
                
                <ol className="space-y-3">
                  {activeRecipe.instructions.map((step, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5 text-xs">
                      <span className="font-bold text-[#E0CA94] shrink-0 mt-0.5 bg-[#2C2417] border border-[#423724] w-5 h-5 rounded-full flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      <p className="leading-relaxed text-[#F4EDD8] flex-1">{step}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Tags */}
              {activeRecipe.tags && activeRecipe.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-2">
                  {activeRecipe.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center space-x-1 px-2 py-0.5 rounded text-[9px] bg-[#2C2417] text-[#A0927C] border border-[#423724]"
                    >
                      <Tag className="w-2.5 h-2.5 text-[#E0CA94]/60" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              )}

            </article>
          </div>
        )}

        {/* VIEW 3: RECIPE CREATE / EDIT */}
        {currentView === 'recipe-edit' && editingRecipe && (
          <div className="flex-1 flex flex-col p-4 space-y-4 animate-fade-in overflow-y-auto">
            
            {/* Form Header */}
            <header className="flex items-center justify-between border-b border-[#423724] pb-2" id="edit-header">
              <button
                onClick={() => {
                  setEditingRecipe(null);
                  setCurrentView(selectedRecipeId ? 'recipe-detail' : 'home');
                }}
                className="flex items-center space-x-1.5 text-xs text-[#A0927C] hover:text-[#F4EDD8] transition-colors"
                id="btn-edit-cancel"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>CANCEL</span>
              </button>

              <button
                onClick={handleSaveRecipe}
                className="px-3 py-1 bg-[#E0CA94] hover:bg-[#CBAE6F] text-[#211B13] rounded text-xs font-bold transition-all active:scale-95"
                id="btn-edit-save"
              >
                SAVE
              </button>
            </header>

            {/* Inputs Form */}
            <div className="space-y-4">
              
              {/* Title */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider">Recipe Title</label>
                <input
                  type="text"
                  placeholder="e.g. Grandma's Cinnamon Rolls"
                  value={editingRecipe.title || ''}
                  onChange={(e) => setEditingRecipe({ ...editingRecipe, title: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded bg-[#2C2417] border border-[#423724] text-[#F4EDD8] focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                  id="recipe-title-input"
                />
              </div>

              {/* Cook Time & Servings */}
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider">Cook Time</label>
                  <input
                    type="text"
                    placeholder="e.g. 45 mins"
                    value={editingRecipe.cookTime || ''}
                    onChange={(e) => setEditingRecipe({ ...editingRecipe, cookTime: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded bg-[#2C2417] border border-[#423724] text-[#F4EDD8] focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider">Servings</label>
                  <input
                    type="text"
                    placeholder="e.g. 4 servings"
                    value={editingRecipe.servings || ''}
                    onChange={(e) => setEditingRecipe({ ...editingRecipe, servings: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded bg-[#2C2417] border border-[#423724] text-[#F4EDD8] focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                  />
                </div>
              </div>

              {/* Category Dropdown */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider">Category</label>
                <select
                  value={editingRecipe.categoryId || ''}
                  onChange={(e) => setEditingRecipe({ ...editingRecipe, categoryId: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded bg-[#2C2417] border border-[#423724] text-[#F4EDD8] focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                >
                  {categories.filter(c => c.id !== 'cat-all').map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Ingredients array builder */}
              <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-[#423724] pb-1">
                  <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider">Ingredients</label>
                  <button
                    type="button"
                    onClick={() => {
                      const current = editingRecipe.ingredients || [];
                      setEditingRecipe({
                        ...editingRecipe,
                        ingredients: [...current, { id: `ing-${Date.now()}`, text: '' }]
                      });
                    }}
                    className="flex items-center space-x-1 text-[10px] text-[#E0CA94] hover:text-[#CBAE6F]"
                  >
                    <Plus className="w-3 h-3" />
                    <span>ADD ROW</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {(editingRecipe.ingredients || []).map((ing, idx) => (
                    <div key={ing.id} className="flex items-center space-x-2">
                      <span className="text-[10px] text-[#706450] w-4">{idx + 1}.</span>
                      <input
                        type="text"
                        placeholder="e.g. 2 cups milk"
                        value={ing.text}
                        onChange={(e) => {
                          const list = [...(editingRecipe.ingredients || [])];
                          list[idx] = { ...list[idx], text: e.target.value };
                          setEditingRecipe({ ...editingRecipe, ingredients: list });
                        }}
                        className="flex-1 px-3 py-1.5 text-xs bg-[#382D1E] border border-[#423724] text-[#F4EDD8] rounded focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const list = (editingRecipe.ingredients || []).filter(item => item.id !== ing.id);
                          setEditingRecipe({ ...editingRecipe, ingredients: list });
                        }}
                        className="text-[#706450] hover:text-red-400"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Instructions array builder */}
              <div className="space-y-2">
                <div className="flex justify-between items-center border-b border-[#423724] pb-1">
                  <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider">Instructions Steps</label>
                  <button
                    type="button"
                    onClick={() => {
                      const current = editingRecipe.instructions || [];
                      setEditingRecipe({
                        ...editingRecipe,
                        instructions: [...current, '']
                      });
                    }}
                    className="flex items-center space-x-1 text-[10px] text-[#E0CA94] hover:text-[#CBAE6F]"
                  >
                    <Plus className="w-3 h-3" />
                    <span>ADD STEP</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {(editingRecipe.instructions || []).map((step, idx) => (
                    <div key={idx} className="flex items-start space-x-2">
                      <span className="text-[10px] text-[#706450] w-4 mt-2">{idx + 1}.</span>
                      <textarea
                        placeholder="e.g. Mix dry ingredients in a spacious bowl..."
                        value={step}
                        rows={2}
                        onChange={(e) => {
                          const list = [...(editingRecipe.instructions || [])];
                          list[idx] = e.target.value;
                          setEditingRecipe({ ...editingRecipe, instructions: list });
                        }}
                        className="flex-1 px-3 py-1.5 text-xs bg-[#382D1E] border border-[#423724] text-[#F4EDD8] rounded focus:outline-none focus:ring-1 focus:ring-[#E0CA94] resize-none"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const list = (editingRecipe.instructions || []).filter((_, i) => i !== idx);
                          setEditingRecipe({ ...editingRecipe, instructions: list });
                        }}
                        className="text-[#706450] hover:text-red-400 mt-2"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recipe Notes */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider">Kitchen Notes / Story</label>
                <textarea
                  placeholder="e.g. This recipe has been cooked on cozy Sundays for a decade..."
                  value={editingRecipe.notes || ''}
                  rows={3}
                  onChange={(e) => setEditingRecipe({ ...editingRecipe, notes: e.target.value })}
                  className="w-full px-3 py-2 text-xs rounded bg-[#2C2417] border border-[#423724] text-[#F4EDD8] focus:outline-none focus:ring-1 focus:ring-[#E0CA94]"
                />
              </div>

              {/* Photo Upload / Gallery Selection */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider block">Recipe Photo (Import from Gallery)</label>
                <div className="flex items-center space-x-2">
                  <label className="flex-1 flex flex-col items-center justify-center border border-dashed border-[#423724] bg-[#2C2417] hover:border-[#E0CA94]/40 rounded-lg p-3 cursor-pointer text-center text-xs transition-colors">
                    <Plus className="w-5 h-5 text-[#E0CA94] mb-1" />
                    <span className="text-[10px] text-[#A0927C]">Choose from gallery or camera</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          if (file.size > 2 * 1024 * 1024) {
                            showNotification('Image size is too large (limit 2MB for storage).', 'error');
                            return;
                          }
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            if (typeof reader.result === 'string') {
                              setEditingRecipe({
                                ...editingRecipe,
                                photos: [reader.result]
                              });
                              showNotification('Photo successfully imported from gallery!');
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  {editingRecipe.photos?.[0] && (
                    <div className="w-16 h-16 rounded overflow-hidden border border-[#E0CA94] relative shrink-0">
                      <img src={editingRecipe.photos[0]} alt="Uploaded preview" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => {
                          setEditingRecipe({
                            ...editingRecipe,
                            photos: []
                          });
                        }}
                        className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-red-400 text-xs font-bold"
                      >
                        REMOVE
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Rating Star Selection */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-[#E0CA94] uppercase tracking-wider block">Cozy Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setEditingRecipe({ ...editingRecipe, rating: val })}
                      className="text-amber-400 focus:outline-none"
                    >
                      <Star className={`w-5 h-5 ${val <= (editingRecipe.rating || 5) ? 'fill-current' : 'text-[#423724]'}`} />
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
