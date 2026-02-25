import { useState, useRef } from "react";
import { Camera, X, Check } from "lucide-react";
import imgIPhone164 from "figma:asset/97f8634911d09cb638c6d853b15b5caf0ee37d83.png";

interface PhotoCaptureScreenProps {
  recipeName: string;
  onSkip: () => void;
  onSubmit: (photoUrl: string | null) => void;
}

export default function PhotoCaptureScreen({ recipeName, onSkip, onSubmit }: PhotoCaptureScreenProps) {
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCapturedPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTakePhoto = () => {
    fileInputRef.current?.click();
  };

  const handleRemovePhoto = () => {
    setCapturedPhoto(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = () => {
    onSubmit(capturedPhoto);
  };

  return (
    <div className="relative size-full">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIPhone164} />
      
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white rounded-[30px] p-[30px] mx-[20px] max-w-[354px] w-full border-5 border-solid border-[#CAD9EB]">
          
          
          <div className="text-center mb-[24px]">
            <h1 className="font-['Coiny:Regular',sans-serif] text-[24px] text-[#63acd5] mb-[12px]">
              Show off your dish!
            </h1>
            <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-gray-600">
              You just cooked <span className="font-['Poppins:SemiBold',sans-serif] text-[#63acd5]">{recipeName}</span>
            </p>
            <p className="font-['Poppins:Regular',sans-serif] text-[12px] text-gray-500 mt-[8px]">
              (Optional - you can skip this step)
            </p>
          </div>

          {/* Photo Preview or Placeholder */}
          <div className="bg-[#f0f7fb] rounded-[20px] h-[280px] mb-[20px] flex items-center justify-center overflow-hidden">
            {capturedPhoto ? (
              <div className="relative size-full">
                <img src={capturedPhoto} alt="Your dish" className="w-full h-full object-cover" />
                <button
                  onClick={handleRemovePhoto}
                  className="absolute top-[12px] right-[12px] bg-white rounded-full p-[8px] hover:bg-gray-100 transition-colors"
                >
                  <X className="size-5 text-gray-700" />
                </button>
              </div>
            ) : (
              <div className="text-center">
                <Camera className="size-16 text-[#91c3df] mx-auto mb-[12px]" />
                <p className="font-['Poppins:Regular',sans-serif] text-[14px] text-[#91c3df]">
                  No photo yet
                </p>
              </div>
            )}
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Buttons */}
          <div className="space-y-[12px]">
            {!capturedPhoto && (
              <button
                onClick={handleTakePhoto}
                className="w-full bg-[#63acd5] text-white rounded-[40px] py-[14px] px-[30px] font-['Coiny:Regular',sans-serif] text-[16px] hover:bg-[#4a9bc5] transition-colors flex items-center justify-center gap-[8px] cursor-pointer"
              >
                <Camera className="size-5" />
                Take Photo
              </button>
            )}
            
            {capturedPhoto && (
              <button
                onClick={handleSubmit}
                className="w-full bg-[#63acd5] text-white rounded-[40px] py-[14px] px-[30px] font-['Coiny:Regular',sans-serif] text-[16px] hover:bg-[#4a9bc5] transition-colors flex items-center justify-center gap-[8px] cursor-pointer"
              >
                <Check className="size-5" />
                Submit Photo
              </button>
            )}

            <button
              onClick={onSkip}
              className="w-full bg-[#e1f4ff] text-[#63acd5] rounded-[40px] py-[14px] px-[30px] font-['Coiny:Regular',sans-serif] text-[16px] hover:bg-[#d0eaff] transition-colors cursor-pointer"
            >
              {capturedPhoto ? "Change Photo" : "Skip"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}