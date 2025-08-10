import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Recipe } from './types';
import { fetchRecipes } from './services/geminiService';
import Header from './components/Header';
import Footer from './components/Footer';
import IngredientInput from './components/IngredientInput';
import RecipeList from './components/RecipeList';
import Loader from './components/Loader';
import ErrorDisplay from './components/ErrorDisplay';
import AboutModal from './components/AboutModal';
import HowItWorks from './components/HowItWorks';
import { useTranslation } from './i18n/TranslationContext';

const App: React.FC = () => {
  const { language, direction } = useTranslation();
  
  // State for results
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  // State for inputs
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [cuisine, setCuisine] = useState<string>('Any Cuisine');
  const [diet, setDiet] = useState<string>('No Restrictions');
  const [servings, setServings] = useState<number>(2);
  const [allergies, setAllergies] = useState<string[]>([]);
  const [searchedIngredients, setSearchedIngredients] = useState<string[]>([]);

  // Modal state
  const [isAboutModalOpen, setIsAboutModalOpen] = useState(false);
  
  const resultsRef = useRef<HTMLDivElement>(null);
  const isInitialMount = useRef(true);

  // Set HTML lang and dir attributes
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
  }, [language, direction]);

  // Effect to reset the entire app state when language changes
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }

    // Reset all state to default when language is changed
    setRecipes([]);
    setIsLoading(false);
    setError(null);
    setIngredients([]);
    setSearchedIngredients([]);
    setCuisine('Any Cuisine');
    setDiet('No Restrictions');
    setServings(2);
    setAllergies([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });

  }, [language]);


  const generateRecipes = useCallback(async (getRecipes: () => Promise<Recipe[]>) => {
    setIsLoading(true);
    setError(null);
    setRecipes([]);

    try {
      const fetchedRecipes = await getRecipes();
      setRecipes(fetchedRecipes);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleFindRecipes = useCallback(async () => {
    setSearchedIngredients(ingredients);
    await generateRecipes(() => fetchRecipes(ingredients, cuisine, diet, servings, allergies, language));
  }, [ingredients, cuisine, diet, servings, allergies, language, generateRecipes]);

  const handleSurpriseMe = useCallback(async () => {
    setSearchedIngredients([]);
    setIngredients([]); // Also clear ingredients for "inspire me"
    await generateRecipes(() => fetchRecipes([], cuisine, diet, servings, allergies, language));
  }, [cuisine, diet, servings, allergies, language, generateRecipes]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 font-sans">
      <Header />
      <main className="flex-grow container mx-auto px-4">
        <HowItWorks />
        <div className="py-12">
            <IngredientInput
                onFindRecipes={handleFindRecipes}
                onSurpriseMe={handleSurpriseMe}
                isLoading={isLoading}
                cuisine={cuisine}
                setCuisine={setCuisine}
                diet={diet}
                setDiet={setDiet}
                servings={servings}
                setServings={setServings}
                allergies={allergies}
                setAllergies={setAllergies}
                ingredients={ingredients}
                setIngredients={setIngredients}
            />
        </div>
        <div ref={resultsRef} className="max-w-5xl mx-auto">
            {isLoading && <Loader />}
            <ErrorDisplay message={error} />
            {!isLoading && !error && <RecipeList recipes={recipes} userIngredients={searchedIngredients} />}
        </div>
      </main>
      <Footer onAboutClick={() => setIsAboutModalOpen(true)} />
      <AboutModal isOpen={isAboutModalOpen} onClose={() => setIsAboutModalOpen(false)} />
    </div>
  );
};

export default App;