import { Recipe } from "./RecipeListScreen";
import { ArrowLeft } from "lucide-react";
import imgIPhone164 from "figma:asset/97f8634911d09cb638c6d853b15b5caf0ee37d83.png";

interface RecipeDetailScreenProps {
  recipe: Recipe;
  onBack: () => void;
  onICookedThis: () => void;
}

export default function RecipeDetailScreen({ recipe, onBack, onICookedThis }: RecipeDetailScreenProps) {
  return (
    <div className="relative size-full">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIPhone164} />
      
      <div className="absolute inset-0 overflow-y-auto">
        <div className="flex flex-col min-h-full px-[20px] py-[20px]">
          {/* Header */}
          <button
            onClick={onBack}
            className="flex items-center gap-2 mb-4 text-[#63acd5] hover:text-[#4a9bc5] transition-colors"
          >
            <ArrowLeft className="size-6" />
            <span className="font-['Coiny:Regular',sans-serif] text-[16px]">Back</span>
          </button>

          {/* Recipe Image */}
          <div className="bg-white rounded-[30px] p-[14px] mb-[20px] border-5 border-solid border-[#CAD9EB]">
            
            <div className="h-[250px] rounded-[25px] overflow-hidden mb-[16px]">
              <img alt={recipe.name} className="w-full h-full object-cover" src={recipe.image} />
            </div>
            
            <div className="text-center mb-[8px]">
              <h1 className="font-['Coiny:Regular',sans-serif] text-[24px] text-[#63acd5] mb-[8px]">{recipe.name}</h1>
              <p className="font-['Poppins:SemiBold',sans-serif] text-[14px] text-[#63acd5]">
                {recipe.time} • {recipe.category}
              </p>
            </div>
          </div>

          {/* Ingredients */}
          <div className="bg-white rounded-[30px] p-[20px] mb-[20px]">
            
            <h2 className="font-['Coiny:Regular',sans-serif] text-[20px] text-[#63acd5] mb-[16px]">Ingredients</h2>
            <ul className="space-y-[8px]">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 flex items-start">
                  <span className="text-[#63acd5] mr-[8px]">•</span>
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div className="bg-white rounded-[30px] p-[20px] mb-[20px]">
            
            <h2 className="font-['Coiny:Regular',sans-serif] text-[20px] text-[#63acd5] mb-[16px]">Steps</h2>
            <ol className="space-y-[12px]">
              {recipe.steps.map((step, index) => (
                <li key={index} className="font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 flex items-start">
                  <span className="font-['Poppins:SemiBold',sans-serif] text-[#63acd5] mr-[12px] min-w-[24px]">{index + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* I Cooked This Button */}
          <button
            onClick={onICookedThis}
            className="bg-[#63acd5] text-white rounded-[40px] py-[16px] px-[40px] font-['Coiny:Regular',sans-serif] text-[18px] hover:bg-[#4a9bc5] transition-colors mb-[20px] cursor-pointer"
          >
            I Cooked This
          </button>
        </div>
      </div>
    </div>
  );
}