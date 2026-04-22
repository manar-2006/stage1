import React from 'react';

// 1. On définit une interface TypeScript pour indiquer les types des props
interface SectionProps {
  title: string;
  children?: React.ReactNode; // Le "?" rend "children" optionnel, ce qui corrige l'erreur 2741
  isCenter?: boolean;
}

export default function IslamicDashboard() {
  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 p-4 font-sans flex items-center justify-center">
      <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-3 gap-2 bg-black p-2 h-[90vh] w-full max-w-6xl mx-auto border-4 border-black">

        {/* --- LIGNE 1 --- */}
        {/* On peut maintenant fermer la balise directement puisque children est optionnel */}
        <Section title="الكتب المتعلقة"  isCenter={true} ><div className="flex flex-col gap-4 mt-4 px-4">
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>الكتاب الاول</span>
                <span className="text-xl">&lt;</span>
             </button>
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>الكتاب الثاني</span>
                <span className="text-xl">&lt;</span>
             </button>
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>الكتاب الثاني</span>
                <span className="text-xl">&lt;</span>
             </button>
          </div>
          </Section>
        <Section title="الآيات.. (الروضات)." isCenter={true}>
           <div className="text-center space-y-4 text-lg font-medium p-4 leading-loose">
            <p>1- أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ</p>
            <p>2- مَزَجْتَ دَمْعاً جَرَى مِنْ مُقْلَةٍ بِدَمِ</p>
            <p>3- أَمْ هَبَّتِ الرِّيحُ مِنْ تِلْقَاءِ كَاظِمَةٍ</p>
            <p>4- وَأَوْمَضَ الْبَرْقُ فِي الظَّلْمَاءِ مِنْ إِضَمِ</p>
          </div></Section>
        <Section title="الكتب المتعلقة" isCenter={true}>
          <div className="flex flex-col gap-4 mt-4 px-4">
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>الكتاب الاول</span>
                <span className="text-xl">&lt;</span>
             </button>
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>الكتاب الثاني</span>
                <span className="text-xl">&lt;</span>
             </button>
          </div>
          </Section>

        {/* --- LIGNE 2 --- */}
        <Section title="الشرح" isCenter={true}>
           {/* Correction Tailwind: border-l-[12px] est remplacé par border-l-12 */}
                <div className="text-center space-y-4 text-lg font-medium p-4 leading-loose">
            <p>1- أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ</p>
            <p>2- مَزَجْتَ دَمْعاً جَرَى مِنْ مُقْلَةٍ بِدَمِ</p>
            <p>3- أَمْ هَبَّتِ الرِّيحُ مِنْ تِلْقَاءِ كَاظِمَةٍ</p>
            <p>4- وَأَوْمَضَ الْبَرْقُ فِي الظَّلْمَاءِ مِنْ إِضَمِ</p>
          
          </div>
        </Section>

        <Section title="اللدنية" isCenter={true}>
          <div className="text-center space-y-4 text-lg font-medium p-4 leading-loose">
            <p>1- أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ</p>
            <p>2- مَزَجْتَ دَمْعاً جَرَى مِنْ مُقْلَةٍ بِدَمِ</p>
            <p>3- أَمْ هَبَّتِ الرِّيحُ مِنْ تِلْقَاءِ كَاظِمَةٍ</p>
            <p>4- وَأَوْمَضَ الْبَرْقُ فِي الظَّلْمَاءِ مِنْ إِضَمِ</p>
          </div>
        </Section>

        <Section title="الكتب المتعلقة " isCenter={true}>
          <div className="flex flex-col gap-4 mt-4 px-4">
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>الكتاب الاول</span>
                <span className="text-xl">&lt;</span>
             </button>
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>الكتاب الثاني</span>
                <span className="text-xl">&lt;</span>
             </button>
          </div>
        </Section>

        {/* --- LIGNE 3 --- */}
        <Section title="السنة (الروضة)"isCenter={true}>
             <div className="text-center space-y-4 text-lg font-medium p-4 leading-loose">
            <p>1- أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ</p>
            <p>2- مَزَجْتَ دَمْعاً جَرَى مِنْ مُقْلَةٍ بِدَمِ</p>
            <p>3- أَمْ هَبَّتِ الرِّيحُ مِنْ تِلْقَاءِ كَاظِمَةٍ</p>
            <p>4- وَأَوْمَضَ الْبَرْقُ فِي الظَّلْمَاءِ مِنْ إِضَمِ</p>
          </div>
           
        </Section>
        
        <Section title="المقترحات والتقييم" isCenter={true}>
             <div className="text-center space-y-4 text-lg font-medium p-4 leading-loose">
            <p>1- أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ</p>
            <p>2- مَزَجْتَ دَمْعاً جَرَى مِنْ مُقْلَةٍ بِدَمِ</p>
            <p>3- أَمْ هَبَّتِ الرِّيحُ مِنْ تِلْقَاءِ كَاظِمَةٍ</p>
            <p>4- وَأَوْمَضَ الْبَرْقُ فِي الظَّلْمَاءِ مِنْ إِضَمِ</p>
          
              
           </div>
        </Section>
        
        <Section title="الكتب المتعلقة" isCenter={true}>
           <div className="flex flex-col gap-4 mt-4 px-4">
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>أقوال أهل العلم</span>
                <span className="text-xl">&lt;</span>
             </button>
             <button className="bg-[#e6e6e6] flex items-center justify-between p-3 rounded-md text-lg font-bold hover:bg-gray-300 transition">
                <span>القصائد</span>
                <span className="text-xl">&lt;</span>
             </button>
          </div>
        </Section>

      </div>
    </div>
  );
}

// 2. On applique l'interface SectionProps au composant pour corriger l'erreur 7031
function Section({ title, children, isCenter = false }: SectionProps) {
  return (
    <div className="bg-white flex flex-col h-full overflow-hidden">
      <div className="py-3 text-center border-b border-transparent">
        <h2 className="text-[#d97757] font-bold text-xl">{title}</h2>
      </div>
      <div className={`flex-1 p-3 flex flex-col ${isCenter ? 'bg-[#fdf3e7] overflow-y-auto' : ''}`}>
        {children}
      </div>
    </div>
  );
}