import { CheckCircle2 } from "lucide-react";
import imgIPhone164 from "figma:asset/97f8634911d09cb638c6d853b15b5caf0ee37d83.png";

interface SuccessScreenProps {
  recipeName: string;
  photoUrl: string | null;
  onBackToRecipes: () => void;
}

export default function SuccessScreen({ recipeName, photoUrl, onBackToRecipes }: SuccessScreenProps) {
  return (
    <div className="relative size-full">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIPhone164} />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white rounded-[30px] p-[30px] mx-[20px] max-w-[354px] w-full border-5 border-solid border-[#CAD9EB]">
          
          
          <div className="text-center mb-[24px]">
            <CheckCircle2 className="size-20 text-[#4ade80] mx-auto mb-[16px]" />
            <h1 className="font-['Coiny:Regular',sans-serif] text-[28px] text-[#63acd5] mb-[12px]">
              Well Done!
            </h1>
            <p className="font-['Poppins:Regular',sans-serif] text-[16px] text-gray-600">
              You successfully cooked
            </p>
            <p className="font-['Poppins:SemiBold',sans-serif] text-[20px] text-[#63acd5] mt-[4px]">
              {recipeName}
            </p>
          </div>

          {/* Show photo if captured */}
          {photoUrl && (
            <div className="bg-[#f0f7fb] rounded-[20px] h-[200px] mb-[24px] overflow-hidden">
              <img src={photoUrl} alt="Your dish" className="w-full h-full object-cover" />
            </div>
          )}

          {/* Message */}
          <div className="bg-[#f0f7fb] rounded-[20px] p-[16px] mb-[24px]">
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-gray-700 text-center">
              {photoUrl 
                ? "Your dish looks amazing! Keep cooking and trying new recipes."
                : "Great job! Keep cooking and trying new recipes."}
            </p>
          </div>

          {/* Button */}
          <button
            onClick={onBackToRecipes}
            className="w-full bg-[#63acd5] text-white rounded-[40px] py-[14px] px-[30px] font-['Coiny:Regular',sans-serif] text-[16px] hover:bg-[#4a9bc5] transition-colors cursor-pointer"
          >
            Back to Recipes
          </button>
        </div>
      </div>
    </div>
  );
}