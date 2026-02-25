import { useState } from "react";
import LandingScreen from "./components/LandingScreen";
import RecipeListScreen, { Recipe } from "./components/RecipeListScreen";
import RecipeDetailScreen from "./components/RecipeDetailScreen";
import PhotoCaptureScreen from "./components/PhotoCaptureScreen";
import SuccessScreen from "./components/SuccessScreen";

type Screen = "landing" | "recipeList" | "recipeDetail" | "photoCapture" | "success";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const handleLetsCook = () => {
    setCurrentScreen("recipeList");
  };

  const handleCookThis = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setCurrentScreen("recipeDetail");
  };

  const handleBackToList = () => {
    setCurrentScreen("recipeList");
    setSelectedRecipe(null);
  };

  const handleICookedThis = () => {
    setCurrentScreen("photoCapture");
  };

  const handleSkipPhoto = () => {
    setCapturedPhoto(null);
    setCurrentScreen("success");
  };

  const handleSubmitPhoto = (photoUrl: string | null) => {
    setCapturedPhoto(photoUrl);
    setCurrentScreen("success");
  };

  const handleBackToRecipes = () => {
    setCurrentScreen("recipeList");
    setSelectedRecipe(null);
    setCapturedPhoto(null);
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-100">
      <div className="relative w-full max-w-[393px] h-full max-h-[852px] bg-white shadow-2xl overflow-hidden">
        {currentScreen === "landing" && (
          <LandingScreen onLetsCook={handleLetsCook} />
        )}
        
        {currentScreen === "recipeList" && (
          <RecipeListScreen onCookThis={handleCookThis} />
        )}
        
        {currentScreen === "recipeDetail" && selectedRecipe && (
          <RecipeDetailScreen
            recipe={selectedRecipe}
            onBack={handleBackToList}
            onICookedThis={handleICookedThis}
          />
        )}
        
        {currentScreen === "photoCapture" && selectedRecipe && (
          <PhotoCaptureScreen
            recipeName={selectedRecipe.name}
            onSkip={handleSkipPhoto}
            onSubmit={handleSubmitPhoto}
          />
        )}
        
        {currentScreen === "success" && selectedRecipe && (
          <SuccessScreen
            recipeName={selectedRecipe.name}
            photoUrl={capturedPhoto}
            onBackToRecipes={handleBackToRecipes}
          />
        )}
      </div>
    </div>
  );
}
