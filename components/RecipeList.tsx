import React from 'react';
import { Recipe } from '../types';
import RecipeCard from './RecipeCard';
import { useTranslation } from '../i18n/TranslationContext';

interface RecipeListProps {
  recipes: Recipe[];
  userIngredients: string[];
}

const RecipeList: React.FC<RecipeListProps> = ({ recipes, userIngredients }) => {
  const { t } = useTranslation();

  if (recipes.length === 0) {
    return (
        <div className="text-center py-16 px-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-sm">
            <svg className="mx-auto h-24 w-24 text-gray-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.285 4.215a2.25 2.25 0 00-2.14-1.996H4.855A2.25 2.25 0 002.715 4.215L3.81 14.83a2.25 2.25 0 002.245 2.07h11.89a2.25 2.25 0 002.245-2.07l1.095-10.615z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 4.5v-.841c0-.493.256-.96.69-1.284a1.875 1.875 0 012.31-.035l.896.646M18.75 4.5v-.841c0-.493-.256-.96-.69-1.284a1.875 1.875 0 00-2.31-.035l-.896.646" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.875v3.375m0 0h-1.125m1.125 0h1.125" />
            </svg>
            <h2 className="mt-4 text-3xl font-semibold text-gray-700">{t('recipeList.empty_title')}</h2>
            <p className="mt-2 text-gray-500 max-w-md mx-auto">{t('recipeList.empty_desc')}</p>
        </div>
    );
  }

  return (
    <div className="space-y-12">
      {recipes.map((recipe, index) => (
        <RecipeCard key={index} recipe={recipe} userIngredients={userIngredients} />
      ))}
    </div>
  );
};

export default RecipeList;