import React, { useState, useMemo } from 'react';
import { ingredientKeys } from '../data/ingredients';
import { cuisines } from '../data/cuisines';
import { allergenKeys } from '../data/allergens';
import { useTranslation } from '../i18n/TranslationContext';

interface IngredientInputProps {
  onFindRecipes: () => void;
  onSurpriseMe: () => void;
  isLoading: boolean;
  cuisine: string;
  setCuisine: (cuisine: string) => void;
  diet: string;
  setDiet: (diet: string) => void;
  servings: number;
  setServings: (servings: number) => void;
  allergies: string[];
  setAllergies: (allergies: string[]) => void;
  ingredients: string[];
  setIngredients: (ingredients: string[]) => void;
}

const IngredientInput: React.FC<IngredientInputProps> = ({ 
    onFindRecipes, 
    onSurpriseMe, 
    isLoading, 
    cuisine, 
    setCuisine,
    diet,
    setDiet,
    servings,
    setServings,
    allergies,
    setAllergies,
    ingredients,
    setIngredients
}) => {
  const { t, language } = useTranslation();
  const [currentIngredient, setCurrentIngredient] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(0);

  const [currentAllergy, setCurrentAllergy] = useState('');
  const [allergySuggestions, setAllergySuggestions] = useState<string[]>([]);
  const [activeAllergySuggestionIndex, setActiveAllergySuggestionIndex] = useState(0);

  const translatedIngredients = useMemo(() => {
    return ingredientKeys.map(key => t(`ingredients.${key}`)).sort((a, b) => a.localeCompare(b, language));
  }, [t, language]);

  const translatedAllergens = useMemo(() => {
    return allergenKeys.map(key => t(`allergens.${key}`)).sort((a, b) => a.localeCompare(b, language));
  }, [t, language]);


  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    setCurrentIngredient(userInput);
    setActiveSuggestionIndex(0);

    if (userInput) {
      const filteredSuggestions = translatedIngredients.filter(
        suggestion =>
          suggestion.toLowerCase().indexOf(userInput.toLowerCase()) > -1 &&
          !ingredients.some(ing => ing.toLowerCase() === suggestion.toLowerCase())
      );
      setSuggestions(filteredSuggestions.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };
  
  const handleSuggestionClick = (suggestion: string) => {
    const trimmedIngredient = suggestion.trim();
    if (trimmedIngredient && !ingredients.find(i => i.toLowerCase() === trimmedIngredient.toLowerCase())) {
        setIngredients([...ingredients, trimmedIngredient]);
    }
    setCurrentIngredient('');
    setSuggestions([]);
  };

  const handleAddIngredient = () => {
    if (suggestions.length > 0 && suggestions[activeSuggestionIndex]) {
        handleSuggestionClick(suggestions[activeSuggestionIndex]);
        return;
    }
    
    const trimmedIngredient = currentIngredient.trim();
    if (trimmedIngredient && !ingredients.find(i => i.toLowerCase() === trimmedIngredient.toLowerCase())) {
      setIngredients([...ingredients, trimmedIngredient]);
    }
    setCurrentIngredient('');
    setSuggestions([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (suggestions.length > 0 && currentIngredient) {
        handleSuggestionClick(suggestions[activeSuggestionIndex]);
      } else {
        handleAddIngredient();
      }
    } else if (e.key === 'ArrowUp') {
        if (suggestions.length > 0) {
            e.preventDefault();
            setActiveSuggestionIndex(prev => (prev === 0 ? suggestions.length - 1 : prev - 1));
        }
    } else if (e.key === 'ArrowDown') {
        if (suggestions.length > 0) {
            e.preventDefault();
            setActiveSuggestionIndex(prev => (prev === suggestions.length - 1 ? 0 : prev + 1));
        }
    } else if (e.key === 'Escape') {
        setSuggestions([]);
    }
  };

  const handleRemoveIngredient = (ingredientToRemove: string) => {
    setIngredients(ingredients.filter(ing => ing !== ingredientToRemove));
  };
  
  const handleAllergyInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const userInput = e.target.value;
    setCurrentAllergy(userInput);
    setActiveAllergySuggestionIndex(0);

    if (userInput) {
      const filteredSuggestions = translatedAllergens.filter(
        (suggestion) =>
          suggestion.toLowerCase().indexOf(userInput.toLowerCase()) > -1 &&
          !allergies.some((a) => a.toLowerCase() === suggestion.toLowerCase())
      );
      setAllergySuggestions(filteredSuggestions.slice(0, 5));
    } else {
      setAllergySuggestions([]);
    }
  };

  const handleAllergySuggestionClick = (suggestion: string) => {
    const trimmedAllergy = suggestion.trim();
    if (trimmedAllergy && !allergies.find((a) => a.toLowerCase() === trimmedAllergy.toLowerCase())) {
      setAllergies([...allergies, trimmedAllergy]);
    }
    setCurrentAllergy('');
    setAllergySuggestions([]);
  };

  const handleAddAllergy = () => {
    if (allergySuggestions.length > 0 && allergySuggestions[activeAllergySuggestionIndex]) {
      handleAllergySuggestionClick(allergySuggestions[activeAllergySuggestionIndex]);
      return;
    }
    const trimmedAllergy = currentAllergy.trim();
    if (trimmedAllergy && !allergies.find((a) => a.toLowerCase() === trimmedAllergy.toLowerCase())) {
        setAllergies([...allergies, trimmedAllergy]);
    }
    setCurrentAllergy('');
    setAllergySuggestions([]);
  };

  const handleAllergyKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (allergySuggestions.length > 0 && currentAllergy) {
        handleAllergySuggestionClick(allergySuggestions[activeAllergySuggestionIndex]);
      } else {
        handleAddAllergy();
      }
    } else if (e.key === 'ArrowUp') {
        if (allergySuggestions.length > 0) {
            e.preventDefault();
            setActiveAllergySuggestionIndex(prev => (prev === 0 ? allergySuggestions.length - 1 : prev - 1));
        }
    } else if (e.key === 'ArrowDown') {
        if (allergySuggestions.length > 0) {
            e.preventDefault();
            setActiveAllergySuggestionIndex(prev => (prev === allergySuggestions.length - 1 ? 0 : prev + 1));
        }
    } else if (e.key === 'Escape') {
        setAllergySuggestions([]);
    }
  };

  const handleRemoveAllergy = (allergyToRemove: string) => {
    setAllergies(allergies.filter(a => a !== allergyToRemove));
  };

  const handleSubmit = () => {
    if (ingredients.length > 0) {
      onFindRecipes();
    }
  };

  const dietOptions = [
      { key: 'No Restrictions', label: t('input.diet_none') },
      { key: 'Vegetarian', label: t('input.diet_vegetarian') },
      { key: 'Vegan', label: t('input.diet_vegan') },
  ];

  return (
    <div className="bg-gradient-to-br from-white to-gray-50 p-6 md:p-8 rounded-2xl shadow-xl max-w-2xl mx-auto w-full border border-gray-200/80">
      <div className="space-y-6">

        <div>
          <h3 className="flex items-center text-lg font-semibold text-gray-700 mb-3">
            <span className="flex items-center justify-center w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm font-bold me-3">1</span>
            {t('input.step1_title')}
          </h3>
          <div className="space-y-4 ps-9">
            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">{t('input.diet')}</label>
                <div className="flex gap-2">
                    {dietOptions.map(d => (
                        <button key={d.key} onClick={() => setDiet(d.key)} disabled={isLoading} className={`w-full py-2 px-3 text-sm font-semibold rounded-md transition-all ${diet === d.key ? 'bg-green-600 text-white shadow-md' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                            {d.label}
                        </button>
                    ))}
                </div>
            </div>
            <div>
                <label htmlFor="servings-input" className="block text-sm font-medium text-gray-600 mb-1">{t('input.servings')}</label>
                <input
                    id="servings-input"
                    type="number"
                    value={servings}
                    onChange={(e) => setServings(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    min="1"
                    disabled={isLoading}
                    className="w-full sm:w-40 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow disabled:bg-gray-100"
                />
            </div>
             <div>
                <label htmlFor="allergy-input" className="block text-sm font-medium text-gray-600 mb-1">{t('input.sensitivities')}</label>
                <div className="relative">
                    <div className="flex items-center gap-2 mb-1">
                        <input
                            id="allergy-input"
                            type="text"
                            value={currentAllergy}
                            onChange={handleAllergyInputChange}
                            onKeyDown={handleAllergyKeyDown}
                            onBlur={() => setTimeout(() => setAllergySuggestions([]), 150)}
                            placeholder={t('input.sensitivities_placeholder')}
                            className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-shadow disabled:bg-gray-100"
                            disabled={isLoading}
                            autoComplete="off"
                        />
                         <button
                            onClick={handleAddAllergy}
                            disabled={isLoading || !currentAllergy.trim()}
                            className="bg-red-100 text-red-800 font-semibold py-2 px-4 rounded-lg hover:bg-red-200 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400 disabled:bg-gray-200 disabled:text-gray-500"
                        >
                            {t('input.add')}
                        </button>
                    </div>
                    {allergySuggestions.length > 0 && currentAllergy && (
                        <ul className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-lg max-h-48 overflow-y-auto">
                            {allergySuggestions.map((suggestion, index) => (
                            <li
                                key={suggestion}
                                onMouseDown={() => handleAllergySuggestionClick(suggestion)}
                                className={`p-2 cursor-pointer text-gray-700 ${index === activeAllergySuggestionIndex ? 'bg-red-100' : 'hover:bg-gray-100'}`}
                            >
                                {suggestion}
                            </li>
                            ))}
                        </ul>
                    )}
                </div>
                {allergies.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 p-2 border-t border-gray-200 mt-3 pt-3">
                    {allergies.map(allergy => (
                        <span key={allergy} className="flex items-center bg-red-100 text-red-800 text-sm font-medium ps-3 pe-2 py-1 rounded-full">
                        {allergy}
                        <button onClick={() => handleRemoveAllergy(allergy)} className="ms-2 text-red-600 hover:text-red-800 disabled:opacity-50" aria-label={`Remove ${allergy}`} disabled={isLoading}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                        </span>
                    ))}
                </div>
            )}
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="cuisine-select" className="flex items-center text-lg font-semibold text-gray-700 mb-2">
            <span className="flex items-center justify-center w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm font-bold me-3">2</span>
            {t('input.step2_title')}
          </label>
          <div className="ps-9 -mt-1">
            <select
              id="cuisine-select"
              value={cuisine}
              onChange={(e) => setCuisine(e.target.value)}
              disabled={isLoading}
              className="w-auto py-2 px-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow disabled:bg-gray-100"
            >
              {cuisines.map(c => <option key={c.value} value={c.value}>{t(c.labelKey)}</option>)}
            </select>
          </div>
        </div>

        <div>
            <label htmlFor="ingredient-input" className="flex items-center text-lg font-semibold text-gray-700 mb-2">
                <span className="flex items-center justify-center w-6 h-6 bg-gray-200 text-gray-600 rounded-full text-sm font-bold me-3">3</span>
                {t('input.step3_title')}
            </label>
            <div className="relative ps-9 -mt-1">
                <div className="flex items-center gap-2 mb-1">
                <input
                    id="ingredient-input"
                    type="text"
                    value={currentIngredient}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    onBlur={() => setTimeout(() => setSuggestions([]), 150)}
                    placeholder={t('input.ingredients_placeholder')}
                    className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow disabled:bg-gray-100 placeholder-gray-400"
                    disabled={isLoading}
                    autoComplete="off"
                />
                <button
                    onClick={handleAddIngredient}
                    disabled={isLoading || !currentIngredient.trim()}
                    className="bg-green-100 text-green-800 font-semibold py-3 px-5 rounded-lg hover:bg-green-200 transition-colors focus:outline-none focus:ring-2 focus:ring-green-400 disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                >
                    {t('input.add')}
                </button>
                </div>
                {suggestions.length > 0 && currentIngredient && (
                <ul className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-lg max-h-60 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                    <li
                        key={suggestion}
                        onMouseDown={() => handleSuggestionClick(suggestion)}
                        className={`p-3 cursor-pointer text-gray-700 ${index === activeSuggestionIndex ? 'bg-green-100' : 'hover:bg-gray-100'}`}
                    >
                        {suggestion}
                    </li>
                    ))}
                </ul>
                )}
            </div>
            {ingredients.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 p-2 border-t border-gray-200 mt-4 pt-4 ms-9">
                {ingredients.map(ingredient => (
                    <span key={ingredient} className="flex items-center bg-green-100 text-green-800 text-sm font-medium ps-3 pe-2 py-1 rounded-full animate-fade-in">
                    {ingredient}
                    <button onClick={() => handleRemoveIngredient(ingredient)} className="ms-2 text-green-600 hover:text-green-800 disabled:opacity-50" aria-label={`Remove ${ingredient}`} disabled={isLoading}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                    </span>
                ))}
                </div>
            )}
        </div>
      </div>

      <div className="mt-8 space-y-4">
        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white font-bold py-4 px-4 rounded-lg text-lg hover:bg-green-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300 disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3 shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40"
          disabled={ingredients.length === 0 || isLoading}
        >
          {isLoading && ingredients.length > 0 ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
              <span>{t('input.thinking')}</span>
            </>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              <span>{t('input.find_recipes')}</span>
            </>
          )}
        </button>
        
        <div className="relative">
            <div className="absolute inset-0 flex items-center" aria-hidden="true"><div className="w-full border-t border-gray-300" /></div>
            <div className="relative flex justify-center text-sm"><span className="bg-white px-2 text-gray-500">{t('input.or')}</span></div>
        </div>

        <button
            onClick={onSurpriseMe}
            disabled={isLoading}
            className="w-full bg-gray-700 text-white font-bold py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors focus:outline-none focus:ring-4 focus:ring-gray-400 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-3"
        >
            {isLoading && ingredients.length === 0 ? (
                 <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    <span>{t('input.getting_ideas')}</span>
                </>
            ) : (
                <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m6.75 12-3-3m0 0-3 3m3-3v6m-1.5-15H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" /></svg>
                    <span>{t('input.inspire_me')}</span>
                </>
            )}
        </button>
      </div>
    </div>
  );
};

export default IngredientInput;