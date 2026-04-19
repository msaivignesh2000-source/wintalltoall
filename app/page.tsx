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

function MeadowBottom() {
  return (
    <svg
      viewBox="0 0 1440 200"
      preserveAspectRatio="none"
      className="absolute bottom-0 left-0 w-full pointer-events-none select-none"
      style={{ height: 160 }}
    >
      <path
        d="M0 200 L0 118 Q180 62 360 92 Q540 122 720 72 Q900 22 1080 72 Q1260 122 1440 102 L1440 200 Z"
        fill="#DDF0E4"
        opacity="0.65"
      />
      <path
        d="M0 200 L0 152 Q200 118 400 138 Q600 158 800 130 Q1000 102 1200 132 Q1350 152 1440 142 L1440 200 Z"
        fill="#C8E8D0"
        opacity="0.75"
      />
      <path
        d="M0 200 L0 178 Q360 164 720 172 Q1080 180 1440 168 L1440 200 Z"
        fill="#B4DCBC"
        opacity="0.85"
      />
    </svg>
  );
}

export default function EntryPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<number[]>([]);

  const toggle = (i: number) => {
    setSelected((prev) => {
      if (prev.includes(i)) return prev.filter((x) => x !== i);
      if (prev.length >= 2) return prev;
      return [...prev, i];
    });
  };

  return (
    <main
      className="relative h-screen flex flex-col items-center justify-between px-6 py-10 overflow-hidden"
      style={{ backgroundColor: '#FFFDF6' }}
    >
      {/* Soft pastel blob backgrounds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(249,180,200,0.38) 0%, transparent 65%)',
            animation: 'floatBlob 14s ease-in-out infinite',
          }}
        />
        <div
          className="absolute -top-16 -left-28 w-[480px] h-[480px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(160,215,248,0.32) 0%, transparent 65%)',
            animation: 'floatBlob 18s ease-in-out -6s infinite',
          }}
        />
        <div
          className="absolute -bottom-44 left-1/2 -translate-x-1/2 w-[700px] h-[420px] rounded-full"
          style={{
            background: 'radial-gradient(ellipse, rgba(140,210,165,0.32) 0%, transparent 60%)',
            animation: 'floatBlob 12s ease-in-out -3s infinite',
          }}
        />
      </div>

      <MeadowBottom />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10"
      >
        <Image
          src="/Logo.png"
          alt="WINTALLtoALL"
          width={68}
          height={68}
          priority
          className="drop-shadow-md"
        />
      </motion.div>

      {/* Question + options */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 w-full max-w-lg text-center"
      >
        <h1
          className="text-4xl md:text-5xl font-extrabold leading-tight mb-2 tracking-tight"
          style={{ color: '#1A3025' }}
        >
          Tell me this<br />
          <span style={{ color: '#3A9060' }}>before we start…</span>
        </h1>
        <p className="text-sm mb-6 leading-relaxed" style={{ color: '#5A7060' }}>
          You have the following options in life. Choose only{' '}
          <span style={{ color: '#3A9060', fontWeight: 700 }}>two</span>.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-4 text-left">
          {OPTIONS.map((opt, i) => {
            const isSel = selected.includes(i);
            const isDisabled = !isSel && selected.length >= 2;
            return (
              <button
                key={i}
                onClick={() => toggle(i)}
                disabled={isDisabled}
                className="relative p-5 rounded-2xl text-sm font-semibold leading-snug transition-all duration-300 text-left"
                style={{
                  background: isSel
                    ? 'rgba(168, 230, 195, 0.45)'
                    : 'rgba(255, 255, 255, 0.88)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: isSel
                    ? '1.5px solid rgba(58, 144, 96, 0.55)'
                    : '1.5px solid rgba(200, 220, 208, 0.6)',
                  boxShadow: isSel
                    ? '0 6px 28px rgba(58, 144, 96, 0.15)'
                    : '0 4px 20px rgba(0,0,0,0.05)',
                  color: isSel
                    ? '#1A3025'
                    : isDisabled
                    ? 'rgba(60,80,65,0.28)'
                    : '#3A5040',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  transform: isSel ? 'scale(1.02)' : 'scale(1)',
                }}
              >
                {isSel && (
                  <span
                    className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(58, 144, 96, 0.18)' }}
                  >
                    <svg
                      viewBox="0 0 10 8"
                      className="w-2.5 h-2.5"
                      fill="none"
                      stroke="#3A9060"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="1,4 3.5,7 9,1" />
                    </svg>
                  </span>
                )}
                {opt}
              </button>
            );
          })}
        </div>

        <p
          className="text-sm font-semibold h-5 transition-all duration-500"
          style={{ color: selected.length === 2 ? '#3A9060' : 'rgba(58,80,65,0.28)' }}
        >
          {selected.length === 0 && 'Choose any two'}
          {selected.length === 1 && 'Choose one more'}
          {selected.length === 2 && 'You\u2019ve chosen your two.'}
        </p>
      </motion.div>

      {/* Reflection + CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="relative z-10 w-full max-w-sm text-center space-y-4"
      >
        <div>
          <p
            className="text-xs font-bold tracking-[0.2em] uppercase mb-1"
            style={{ color: 'rgba(58,80,65,0.38)' }}
          >
            Don&apos;t rush. Take a moment.
          </p>
          <p
            className="text-xs leading-relaxed italic"
            style={{ color: 'rgba(58,80,65,0.42)' }}
          >
            If you don&apos;t want to answer here, answer it honestly to yourself.<br />
            This is not a question. This is your reality.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => router.push('/story')}
          className="w-full py-4 rounded-2xl font-bold tracking-[0.18em] text-sm uppercase cursor-pointer transition-all"
          style={{
            background: 'linear-gradient(135deg, #62C882 0%, #3A9060 55%, #2A7848 100%)',
            color: '#FFFFFF',
            boxShadow: '0 6px 28px rgba(58, 144, 96, 0.35)',
          }}
        >
          Now We Go
        </motion.button>
      </motion.div>
    </main>
  );
}
