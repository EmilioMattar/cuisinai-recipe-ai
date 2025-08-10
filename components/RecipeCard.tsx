import React from 'react';
import { Recipe } from '../types';
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis';
import { useTranslation } from '../i18n/TranslationContext';

interface RecipeCardProps {
  recipe: Recipe;
  userIngredients: string[];
}

const TimeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);

const ServingsIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-500">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.126-2.072M6.25 16.5a9.337 9.337 0 014.126-2.072m0 0a3.375 3.375 0 016.25 0m-6.25 0a3.375 3.375 0 00-6.25 0M3.375 19.128a9.38 9.38 0 012.625.372M9 12.75a3 3 0 116 0 3 3 0 01-6 0z" />
    </svg>
);

const ImagePlaceholderIcon = () => (
    <svg className="w-16 h-16 text-green-200" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
);

const SpeakerIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z" />
    </svg>
);

const StopIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-600">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 7.5A2.25 2.25 0 0 1 7.5 5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25-2.25h-9a2.25 2.25 0 0 1-2.25-2.25v-9Z" />
    </svg>
);


const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, userIngredients }) => {
    const { t } = useTranslation();
    const userIngredientsLower = userIngredients.map(ing => ing.toLowerCase());
    const { isSpeaking, speak, cancel } = useSpeechSynthesis();
    
    const hasIngredient = (name: string) => {
        const cleanName = name.toLowerCase().replace(/s$/, '');
        return userIngredientsLower.some(userIng => {
            const cleanUserIng = userIng.toLowerCase().replace(/s$/, '');
            return cleanName.includes(cleanUserIng) || cleanUserIng.includes(cleanName);
        });
    };
    
    const handleToggleSpeech = () => {
        if (isSpeaking) {
            cancel();
        } else {
            const instructionsText = recipe.instructions
                .map((step, index) => `${t('recipeCard.step', { number: index + 1 })}. ${step}`)
                .join(' ');
            speak({ text: `${t('recipeCard.instructions_for', { recipeName: recipe.recipeName })}. ${instructionsText}` });
        }
    };

    return (
        <article className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200/80 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1.5 group" aria-labelledby={`recipe-title-${recipe.recipeName.replace(/\s+/g, '-')}`}>
            <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-4 bg-slate-50 flex items-center justify-center min-h-[200px] md:min-h-full overflow-hidden">
                    {recipe.imageUrl ? (
                        <img 
                            src={recipe.imageUrl} 
                            alt={`A dish of ${recipe.recipeName}`} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="p-8 md:p-4">
                            <ImagePlaceholderIcon />
                        </div>
                    )}
                </div>
                
                <div className="p-6 md:p-8 md:col-span-8 flex flex-col">
                    <header>
                        <h3 id={`recipe-title-${recipe.recipeName.replace(/\s+/g, '-')}`} className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 tracking-tight">{recipe.recipeName}</h3>
                        <p className="text-gray-600 mb-5">{recipe.description}</p>
                    </header>
                    
                    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-700 mb-6 border-t border-b border-gray-200 py-3">
                        <div className="flex items-center" title="Preparation Time">
                            <TimeIcon /><strong className="ms-1.5">{t('recipeCard.prep')}:</strong><span className="ms-1.5">{recipe.prepTime}</span>
                        </div>
                        <div className="flex items-center" title="Cooking Time">
                            <TimeIcon /><strong className="ms-1.5">{t('recipeCard.cook')}:</strong><span className="ms-1.5">{recipe.cookTime}</span>
                        </div>
                        <div className="flex items-center" title={`${t('recipeCard.serves')} ${recipe.servings}`}>
                            <ServingsIcon /><strong className="ms-1.5">{t('recipeCard.serves')}:</strong><span className="ms-1.5">{recipe.servings}</span>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-6 flex-grow">
                        <div>
                            <h4 className="text-xl font-semibold text-gray-800 mb-4">{t('recipeCard.ingredients')}</h4>
                            <ul className="space-y-2">
                            {recipe.ingredients.map((ing, index) => (
                                <li key={index} className="flex items-start">
                                    <span className={`me-3 mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${hasIngredient(ing.name) ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`}></span>
                                    <div>
                                        <span className={`font-medium ${hasIngredient(ing.name) ? 'text-green-900' : 'text-gray-800'}`}>{ing.name}</span>
                                        <span className="text-gray-600 text-sm"> – {ing.quantity}</span>
                                    </div>
                                </li>
                            ))}
                            </ul>
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h4 className="text-xl font-semibold text-gray-800">{t('recipeCard.instructions')}</h4>
                                <button
                                    onClick={handleToggleSpeech}
                                    className="p-2 rounded-full transition-colors hover:bg-gray-100 active:bg-gray-200"
                                    aria-label={isSpeaking ? t('recipeCard.stop_reading_aria') : t('recipeCard.read_aloud_aria')}
                                >
                                    {isSpeaking ? <StopIcon /> : <SpeakerIcon />}
                                </button>
                            </div>
                            <ol className="space-y-4 text-gray-700">
                                {recipe.instructions.map((step, index) => (
                                    <li key={index} className="flex">
                                        <span className="bg-green-600 text-white rounded-full w-6 h-6 text-sm font-bold flex items-center justify-center me-4 flex-shrink-0">{index + 1}</span>
                                        <span className="flex-1">{step}</span>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
};

export default RecipeCard;