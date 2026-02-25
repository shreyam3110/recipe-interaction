import imgIPhone164 from "figma:asset/97f8634911d09cb638c6d853b15b5caf0ee37d83.png";
import imgRectangle6 from "figma:asset/649d42b75e22444d49facc15f16e4754dc5f0ecc.png";
import imgRectangle7 from "figma:asset/faf041a5d8a2afb4be16844724bb8b9c512fde24.png";
import imgRectangle8 from "figma:asset/824d7a5ccc721031c608e45dc8abe886f89e098d.png";

function Frame10() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:SemiBold',sans-serif] gap-[4px] items-start leading-[0] relative shrink-0 text-[12px] w-full">
      <div className="flex flex-col justify-center relative shrink-0 text-center whitespace-nowrap">
        <p className="leading-[normal]">7 mins • Protein Boost</p>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]">
        <p className="leading-[normal] whitespace-pre-wrap">Simple, filling, and better than instant noodles.</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#63acd5] w-full">
      <p className="font-['Coiny:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center">Egg Toast</p>
      <Frame10 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <div className="h-[168px] relative rounded-[25px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[25px] size-full" src={imgRectangle6} />
      </div>
      <Frame9 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[#e1f4ff] relative rounded-[40px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#63acd5] border-solid inset-0 pointer-events-none rounded-[40px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[10px] relative w-full">
          <div className="flex flex-col font-['Coiny:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#63acd5] text-[12px] text-center whitespace-nowrap">
            <p className="leading-[normal]">Cook This</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px relative">
      <Frame2 />
      <Frame />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-white h-[317px] relative rounded-[30px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-5 border-[#cad9eb] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex items-start p-[14px] relative size-full">
        <Frame3 />
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:SemiBold',sans-serif] gap-[4px] items-start leading-[0] relative shrink-0 text-[12px] w-full">
      <div className="flex flex-col justify-center relative shrink-0 text-center whitespace-nowrap">
        <p className="leading-[normal]">5 mins • Energy Boost</p>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]">
        <p className="leading-[normal] whitespace-pre-wrap">Sweet, quick, and zero effort.</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#63acd5] w-full">
      <p className="font-['Coiny:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center">Peanut Butter Banana Toast</p>
      <Frame13 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <div className="h-[168px] relative rounded-[25px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[25px] size-full" src={imgRectangle7} />
      </div>
      <Frame12 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[#e1f4ff] relative rounded-[40px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#63acd5] border-solid inset-0 pointer-events-none rounded-[40px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[10px] relative w-full">
          <div className="flex flex-col font-['Coiny:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#63acd5] text-[12px] text-center whitespace-nowrap">
            <p className="leading-[normal]">Cook This</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px relative">
      <Frame7 />
      <Frame1 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-white h-[317px] relative rounded-[30px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-5 border-[#cad9eb] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex items-start p-[14px] relative size-full">
        <Frame6 />
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:SemiBold',sans-serif] gap-[4px] items-start leading-[0] relative shrink-0 text-[12px] w-full">
      <div className="flex flex-col justify-center relative shrink-0 text-center whitespace-nowrap">
        <p className="leading-[normal]">5 mins • Energy Boost</p>
      </div>
      <div className="flex flex-col justify-center min-w-full relative shrink-0 w-[min-content]">
        <p className="leading-[normal] whitespace-pre-wrap">Sweet, quick, and zero effort.</p>
      </div>
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#63acd5] w-full">
      <p className="font-['Coiny:Regular',sans-serif] leading-[20px] relative shrink-0 text-[16px] text-center">Midnight Curd Bowl</p>
      <Frame17 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
      <div className="h-[168px] relative rounded-[25px] shrink-0 w-full">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[25px] size-full" src={imgRectangle8} />
      </div>
      <Frame16 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="bg-[#e1f4ff] relative rounded-[40px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border border-[#63acd5] border-solid inset-0 pointer-events-none rounded-[40px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[10px] relative w-full">
          <div className="flex flex-col font-['Coiny:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#63acd5] text-[12px] text-center whitespace-nowrap">
            <p className="leading-[normal]">Cook This</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-h-px min-w-px relative">
      <Frame15 />
      <Frame18 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="bg-white h-[317px] relative rounded-[30px] shrink-0 w-full">
      <div aria-hidden="true" className="absolute border-5 border-[#cad9eb] border-solid inset-0 pointer-events-none rounded-[30px]" />
      <div className="content-stretch flex items-start p-[14px] relative size-full">
        <Frame14 />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[25px] items-start left-[20px] top-[56px] w-[354px]">
      <Frame4 />
      <Frame5 />
      <Frame8 />
    </div>
  );
}

export default function IPhone() {
  return (
    <div className="relative size-full" data-name="iPhone 16 - 4">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgIPhone164} />
      <Frame11 />
    </div>
  );
}