'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';

const OPTIONS = [
  'Luxurious home, car, money',
  'Good health for you and your family',
  'Pure Air to breathe',
  'Clean Water that never runs out',
];

export default function EntryPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (i: number) => {
    setSelected(prev => {
      if (prev.includes(i)) return prev.filter(x => x !== i);
      if (prev.length >= 2) return prev;
      return [...prev, i];
    });
  };

  return (
    <main
      className="h-screen flex flex-col items-center justify-between px-6 py-10 overflow-hidden"
      style={{ backgroundColor: '#EDE8D4' }}
    >
      {/* Top — logo */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Image src="/Logo.png" alt="WINTALLtoALL" width={90} height={90} priority />
      </motion.div>

      {/* Middle — heading + options */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="max-w-xl w-full text-center flex flex-col items-center"
      >
        <p className="text-2xl font-bold text-stone-900 mb-2 tracking-wide">
          Tell me this before we start…
        </p>

        <p className="text-base text-stone-700 mb-7 leading-relaxed">
          You have the following options in your life.<br />
          But you can choose only any <em>two</em> now:
        </p>

        {/* 2-column option grid */}
        <div className="grid grid-cols-2 gap-3 w-full mb-3 text-left">
          {OPTIONS.map((opt, i) => {
            const isSelected = selected.includes(i);
            const isDisabled = !isSelected && selected.length >= 2;
            return (
              <button
                key={i}
                onClick={() => toggle(i)}
                disabled={isDisabled}
                className={`flex items-center gap-3 px-5 py-5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#2A4A5E] bg-[#2A4A5E] text-white'
                    : isDisabled
                    ? 'border-stone-300 bg-stone-100/50 text-stone-400 cursor-not-allowed opacity-50'
                    : 'border-stone-400 bg-white/55 text-stone-800 hover:border-[#2A4A5E] hover:bg-white/75'
                }`}
              >
                <span
                  className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'border-white bg-white' : 'border-stone-500'
                  }`}
                >
                  {isSelected && (
                    <svg viewBox="0 0 12 10" className="w-3 h-3" fill="none" stroke="#2A4A5E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="1,5 4.5,8.5 11,1" />
                    </svg>
                  )}
                </span>
                <span className="text-base font-semibold leading-snug">{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Selection hint */}
        <p className={`text-sm font-semibold h-5 transition-colors ${
          selected.length === 2 ? 'text-[#2A4A5E]' : 'text-stone-600'
        }`}>
          {selected.length === 0 && 'Choose any two'}
          {selected.length === 1 && 'Choose one more'}
          {selected.length === 2 && "You\u2019ve chosen your two."}
        </p>
      </motion.div>

      {/* Bottom — reflective text + button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="text-center flex flex-col items-center gap-4"
      >
        <div>
          <p className="text-sm font-semibold text-stone-700 mb-1 tracking-wide">
            Don't rush. Take a moment.
          </p>
          <p className="text-sm text-stone-600 italic leading-relaxed">
            If you don't want to answer here, just answer it honestly to yourself.<br />
            Because this is not a question. This is your reality.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push('/story')}
          className="bg-[#2A4A5E] text-white px-14 py-4 rounded-full tracking-widest text-sm uppercase font-bold hover:bg-[#1e3849] transition-colors cursor-pointer"
        >
          Now We Go
        </motion.button>
      </motion.div>
    </main>
  );
}
