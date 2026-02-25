import imgIPhone164 from "figma:asset/97f8634911d09cb638c6d853b15b5caf0ee37d83.png";
import imgRectangle6 from "figma:asset/649d42b75e22444d49facc15f16e4754dc5f0ecc.png";
import imgRectangle7 from "figma:asset/faf041a5d8a2afb4be16844724bb8b9c512fde24.png";
import imgRectangle8 from "figma:asset/824d7a5ccc721031c608e45dc8abe886f89e098d.png";

export interface Recipe {
  id: string;
  name: string;
  time: string;
  category: string;
  description: string;
  image: string;
  ingredients: string[];
  steps: string[];
}

interface RecipeCardProps {
  recipe: Recipe;
  onCookThis: (recipe: Recipe) => void;
}

function RecipeCard({ recipe, onCookThis }: RecipeCardProps) {
  return (
    <div className="bg-white h-[317px] relative rounded-[30px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-5 border-[#cad9eb] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex items-start p-[14px] relative size-full">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px relative">
          <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
            <div className="h-[168px] relative rounded-[25px] shrink-0 w-full">
              <img alt={recipe.name} className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[25px] size-full" src={recipe.image} />
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#63acd5] w-full">
              <p className="font-['Coiny:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center">{recipe.name}</p>
              <div className="content-stretch flex flex-col font-['Poppins:SemiBold',sans-serif] gap-[4px] items-start leading-[0] relative shrink-0 text-[12px] w-full">
                <div className="flex flex-col justify-center relative shrink-0 text-center whitespace-nowrap">
                  <p className="leading-[normal]">{recipe.time} • {recipe.category}</p>
                </div>
                <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]">
                  <p className="leading-[normal] whitespace-pre-wrap">{recipe.description}</p>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => onCookThis(recipe)}
            className="bg-[#e1f4ff] relative rounded-[40px] shrink-0 w-full cursor-pointer hover:bg-[#d0eaff] transition-colors"
          >
            <div aria-hidden="true" className="absolute border border-[#63acd5] border-solid inset-0 pointer-events-none rounded-[40px]" />
            <div className="flex flex-row items-center justify-center size-full">
              <div className="content-stretch flex items-center justify-center p-[10px] relative w-full">
                <div className="flex flex-col font-['Coiny:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#63acd5] text-[12px] text-center whitespace-nowrap">
                  <p className="leading-[normal]">Cook This</p>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

interface RecipeListScreenProps {
  onCookThis: (recipe: Recipe) => void;
}

export default function RecipeListScreen({ onCookThis }: RecipeListScreenProps) {
  const recipes: Recipe[] = [
    {
      id: "egg-toast",
      name: "Egg Toast",
      time: "7 mins",
      category: "Protein Boost",
      description: "Simple, filling, and better than instant noodles.",
      image: imgRectangle6,
      ingredients: [
        "2 slices of bread",
        "2 eggs",
        "1 tbsp butter",
        "Salt and pepper to taste",
        "Optional: cheese, herbs"
      ],
      steps: [
        "Heat a pan on medium heat and melt butter",
        "Crack eggs into the pan and cook until whites are set",
        "Season with salt and pepper",
        "Toast bread slices in a toaster or same pan",
        "Place cooked eggs on toast",
        "Add cheese or herbs if desired",
        "Serve hot and enjoy!"
      ]
    },
    {
      id: "pb-banana-toast",
      name: "Peanut Butter Banana Toast",
      time: "5 mins",
      category: "Energy Boost",
      description: "Sweet, quick, and zero effort.",
      image: imgRectangle7,
      ingredients: [
        "2 slices of bread",
        "2 tbsp peanut butter",
        "1 banana",
        "Optional: honey, cinnamon"
      ],
      steps: [
        "Toast the bread slices until golden brown",
        "Spread peanut butter evenly on each slice",
        "Slice banana into thin rounds",
        "Arrange banana slices on top of peanut butter",
        "Drizzle with honey if desired",
        "Sprinkle cinnamon on top for extra flavor",
        "Enjoy immediately!"
      ]
    },
    {
      id: "curd-bowl",
      name: "Midnight Curd Bowl",
      time: "4 mins",
      category: "Gut Friendly",
      description: "Cool, light, and super easy to make.",
      image: imgRectangle8,
      ingredients: [
        "1 cup curd/yogurt",
        "1/2 cup mixed berries (strawberries, blueberries, raspberries)",
        "2 tbsp granola",
        "1 tbsp honey",
        "Optional: nuts, seeds"
      ],
      steps: [
        "Pour curd into a bowl",
        "Wash and add fresh berries or any fruits on top",
        "Sprinkle granola evenly",
        "Drizzle honey over the bowl",
        "Add nuts or seeds if you like",
        "Mix gently or eat as is",
        "Perfect late-night snack!"
      ]
    }
  ];

  return (
    <div className="relative size-full" data-name="iPhone 16 - 4">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIPhone164} />
      <div className="absolute inset-0 overflow-y-auto">
        <div className="content-stretch flex flex-col gap-[25px] items-start px-[20px] py-[56px]">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} onCookThis={onCookThis} />
          ))}
        </div>
      </div>
    </div>
  );
}
