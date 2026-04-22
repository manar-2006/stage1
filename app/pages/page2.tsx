// components/QiraatGrid.tsx
import React from 'react';

// Update your component definition at the top of the file:
const QiraatCard = ({ 
  title, 
  text, 
  isActive = false, 
  isCenter = false // 1. Add it here
}: { 
  title: string, 
  text: string, 
  isActive?: boolean,
  isCenter?: boolean // 2. Add the type here
}) => (
  <div className={`flex flex-col border border-stone-800 rounded-sm overflow-hidden bg-[#fdf6e3] 
    ${isActive ? 'ring-2 ring-orange-400' : ''} 
    ${isCenter ? 'shadow-lg' : ''} // 3. Use it if you want special styling
  `}>
    <div className="bg-[#d4c391] py-1 px-4 text-center font-bold text-sm border-b border-stone-800">
      {title}
    </div>
    <div className="p-4 text-right leading-relaxed text-gray-800 font-serif" dir="rtl">
      {text}
    </div>
  </div>
);

export default function QiraatGrid() {
   const sampleAyah0 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah1 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَالِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah2 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah3 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah4 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah5 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah6 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah7 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah8 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";
   const sampleAyah9 = "  اِ۬لْحَمْدُ لِلهِ رَبِّ اِ۬لْعَٰلَمِينَ (1)اَ۬لرَّحْمَٰنِ اِ۬لرَّحِيمِ (2) مَلِكِ يَوْمِ اِ۬لدِّينِۖ (3)إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُۖ (4) اُ۪هْدنااَ۬لصِّرَٰطَ اَ۬لْمُسْتَقِيمَ (5) صِرَٰطَ اَ۬لذِينَ أَنْعَمْت عَلَيْهِمْ (6) غَيْرِ اِ۬لْمَغْضُوبِ عَلَيْهِمْ وَلَا اَ۬لضَّآلِّينَۖ (7)";

  return (
    <div className="min-h-screen bg-[#ffffff] p-4 font-sans">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        
        {/* Left Column */}
        <div className="space-y-4">
          <QiraatCard title="إسحاق الوراق عن خلف البزار" text={sampleAyah2} isCenter={true} />
          <QiraatCard title="رويس عن يعقوب الحضرمي" text={sampleAyah3} isCenter={true} />
          <QiraatCard title="ابن وردان عن أبي جعفر" text={sampleAyah4} isCenter={true} />
          <QiraatCard title="الدوري عن الكسائي" text={sampleAyah5} isCenter={true} />
        </div>

        {/* Center Main Display (Spans 2 columns on desktop) */}
        <div className="md:col-span-1 lg:col-span-2 space-y-4">
          {/* Main "Warsh" Card */}
          <div className="bg-[#fdf6e3] border-2 border-orange-400 rounded-lg p-6">
             <h2 className="text-center text-2xl font-bold text-orange-700 mb-6">ورش عن نافع</h2>
             
             {/* Interaction Chips */}
             <div className="flex justify-center gap-2 mb-6">
                {['خطأ', 'توقف', 'لحن خفي', 'لحن جلي'].map((label) => (
                  <button key={label} className="border border-stone-400 px-3 py-1 text-sm rounded hover:bg-stone-200">
                    {label}
                  </button>
                ))}
             </div>

             <p className="text-right text-2xl leading-loose mb-10 font-serif" dir="rtl">
               {sampleAyah0}
             </p>

             {/* Player Controls Placeholder */}
             <div className="flex items-center justify-center gap-8 bg-stone-100 p-4 rounded-full">
                <button className="text-xl">⏮</button>
                <button className="text-4xl bg-stone-800 text-white rounded-full p-2">▶</button>
                <button className="text-xl">⏭</button>
             </div>
          </div>

          {/* Secondary focus below main */}
          <QiraatCard title="حفص عن عاصم" text={sampleAyah1} isActive={true} isCenter={true} />
        </div>

        {/* Right Column */}
        <div className="space-y-4">
          <QiraatCard title="قنبل عن ابن كثير" text={sampleAyah6} isCenter={true}/>
          <QiraatCard title="الدوري عن أبي عمرو" text={sampleAyah7} isCenter={true} />
          <QiraatCard title="هشام عن ابن عامر" text={sampleAyah8} isCenter={true}/>
          <QiraatCard title="خلف عن حمزة" text={sampleAyah9} isCenter={true} />
        </div>

      </div>
    </div>
  );
}