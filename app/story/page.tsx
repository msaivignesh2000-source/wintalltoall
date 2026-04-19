'use client';
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import FadeInBlock from '@/components/FadeInBlock';

type CardType = 'care' | 'protect' | 'tell' | 'nothing' | null;

function CardIcon({ type }: { type: string }) {
  const s = {
    width: 16, height: 16, viewBox: '0 0 24 24',
    fill: 'none' as const, stroke: 'currentColor',
    strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const,
  };
  if (type === 'care')
    return <svg {...s}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>;
  if (type === 'protect')
    return <svg {...s}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
  if (type === 'tell')
    return <svg {...s}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
  return <svg {...s}><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>;
}

function AnimatedTree() {
  return (
    <div style={{ width: 260, height: 520 }}>
      <svg viewBox="0 0 260 520" fill="none">

        {/* Trunk — warm sketch brown */}
        <path
          d="M 128 510 C 126 438 132 356 125 278 C 118 200 128 156 123 86"
          stroke="#C4956A" strokeWidth="3.5" strokeLinecap="round"
        />

        {/* Root flares */}
        <path d="M 128 510 C 143 503 160 508 168 518" stroke="#C4956A" strokeWidth="2" strokeLinecap="round"/>
        <path d="M 128 510 C 113 503 96 508 88 518" stroke="#C4956A" strokeWidth="2" strokeLinecap="round"/>

        {/* Branch A — upper right (swing lives here) */}
        <path d="M 123 164 C 158 148 196 138 230 128" stroke="#C4956A" strokeWidth="2.2" strokeLinecap="round"/>
        {/* Branch B — upper left */}
        <path d="M 124 192 C 97 177 67 169 40 162" stroke="#C4956A" strokeWidth="2" strokeLinecap="round"/>
        {/* Branch C — mid left */}
        <path d="M 125 278 C 103 265 77 257 56 250" stroke="#C4956A" strokeWidth="1.8" strokeLinecap="round"/>
        {/* Branch D — small top */}
        <path d="M 122 118 C 138 103 154 93 165 84" stroke="#C4956A" strokeWidth="1.5" strokeLinecap="round"/>
        {/* Branch E — small mid right */}
        <path d="M 124 237 C 148 223 172 216 193 209" stroke="#C4956A" strokeWidth="1.6" strokeLinecap="round"/>

        {/* ── Pink leaves ── */}
        <ellipse cx="40" cy="158" rx="16" ry="10" fill="#F9B8CB" opacity="0.88"
          transform="rotate(-18 40 158)"
          style={{ animation: 'leafFloat 3.5s ease-in-out infinite', transformOrigin: '40px 158px' }}
        />
        <ellipse cx="165" cy="81" rx="13" ry="8" fill="#F9B8CB" opacity="0.82"
          transform="rotate(16 165 81)"
          style={{ animation: 'leafFloat 3.8s ease-in-out 1.1s infinite', transformOrigin: '165px 81px' }}
        />
        <ellipse cx="193" cy="207" rx="12" ry="7" fill="#F9B8CB" opacity="0.72"
          transform="rotate(-14 193 207)"
          style={{ animation: 'leafFloat 4.5s ease-in-out 1.8s infinite', transformOrigin: '193px 207px' }}
        />
        <ellipse cx="68" cy="167" rx="9" ry="6" fill="#F4C8D8" opacity="0.65"
          transform="rotate(10 68 167)"
          style={{ animation: 'leafFloat 4.2s ease-in-out 0.6s infinite', transformOrigin: '68px 167px' }}
        />

        {/* ── Blue leaves ── */}
        <ellipse cx="230" cy="125" rx="16" ry="9" fill="#9DD4F0" opacity="0.88"
          transform="rotate(22 230 125)"
          style={{ animation: 'leafFloat 3.2s ease-in-out 0.4s infinite', transformOrigin: '230px 125px' }}
        />
        <ellipse cx="198" cy="134" rx="11" ry="7" fill="#9DD4F0" opacity="0.68"
          transform="rotate(-8 198 134)"
          style={{ animation: 'leafFloat 4.0s ease-in-out 1.4s infinite', transformOrigin: '198px 134px' }}
        />
        <ellipse cx="56" cy="247" rx="13" ry="8" fill="#9DD4F0" opacity="0.78"
          transform="rotate(-16 56 247)"
          style={{ animation: 'leafFloat 3.6s ease-in-out 2.0s infinite', transformOrigin: '56px 247px' }}
        />

        {/* ── Swing — pivots at (213, 131) on Branch A ── */}
        <motion.g
          animate={{ rotate: [-14, 14, -14] }}
          transition={{ duration: 2.8, ease: 'easeInOut', repeat: Infinity, repeatType: 'loop' }}
          style={{ transformOrigin: '213px 131px' }}
        >
          {/* Ropes */}
          <line x1="207" y1="131" x2="200" y2="220" stroke="#A8C8DC" strokeWidth="1.4" strokeLinecap="round"/>
          <line x1="219" y1="129" x2="219" y2="218" stroke="#A8C8DC" strokeWidth="1.4" strokeLinecap="round"/>
          {/* Seat */}
          <rect x="198" y="217" width="23" height="6" rx="3" fill="#C4956A"/>
          {/* Small child silhouette */}
          <circle cx="210" cy="209" r="5" fill="#F9D4BE" opacity="0.9"/>
          <path d="M210 214 L210 226" stroke="#C0906A" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M210 218 L205 224 M210 218 L215 224" stroke="#C0906A" strokeWidth="1.4" strokeLinecap="round"/>
          <path d="M210 226 L206 236 M210 226 L214 236" stroke="#C0906A" strokeWidth="1.3" strokeLinecap="round"/>
        </motion.g>

        {/* Small ground grass */}
        <path d="M 94 506 C 99 498 109 494 115 500" stroke="#A8C890" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
        <path d="M 147 507 C 152 499 162 495 168 502" stroke="#A8C890" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
        <path d="M 110 510 C 114 504 120 501 124 506" stroke="#B8D4A0" strokeWidth="1.0" fill="none" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

export default function StoryPage() {
  const router = useRouter();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const s = window.scrollY;
      const t = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(t > 0 ? s / t : 0);
      setAtTop(s < 80);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [pickerDay, setPickerDay] = useState('');
  const [pickerMonth, setPickerMonth] = useState('');
  const [pickerYear, setPickerYear] = useState('');
  const pickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pickerMonth && pickerYear) {
      setTimeline(`${pickerDay ? pickerDay + ' ' : ''}${pickerMonth} ${pickerYear}`);
    }
  }, [pickerDay, pickerMonth, pickerYear]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node))
        setShowDatePicker(false);
    };
    if (showDatePicker) document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showDatePicker]);

  const [treeCount, setTreeCount] = useState('');
  const [timeline, setTimeline] = useState('');
  const [selectedCard, setSelectedCard] = useState<CardType>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (submitting || submitted) return;
    setSubmitting(true);
    try {
      if (treeCount && timeline) {
        await fetch('/api/commitments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'plant_trees', tree_count: parseInt(treeCount), timeline }),
        });
      } else if (selectedCard) {
        await fetch('/api/commitments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: selectedCard }),
        });
      }
    } catch {}
    setSubmitted(true);
    setSubmitting(false);
  };

  const cards: { type: CardType; label: string }[] = [
    { type: 'care',    label: 'I will take care of a plant or tree in my surroundings' },
    { type: 'protect', label: 'I will make sure one tree is not cut if I can help it' },
    { type: 'tell',    label: 'I will tell at least one person to plant or protect a tree' },
    { type: 'nothing', label: 'I read this… and I am choosing to do nothing' },
  ];

  return (
    <main className="relative min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>

      {/* Progress bar — pink to blue gradient */}
      <motion.div
        className="fixed top-0 left-0 w-full h-[3px] z-50 origin-left"
        style={{
          scaleX: scrollProgress,
          background: 'linear-gradient(90deg, #F4A8BE 0%, #9DD4F0 100%)',
        }}
      />

      {/* Scroll cue */}
      <AnimatePresence>
        {atTop && (
          <motion.div
            key="cue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 pointer-events-none z-40"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.7, ease: 'easeInOut' }}
              className="text-2xl select-none"
              style={{ color: '#A8D4C0', opacity: 0.75 }}
            >↓</motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-5xl mx-auto px-6 py-28">
        <div className="flex gap-16 items-start">

          {/* ── Narrative text ── */}
          <div className="flex-1 space-y-16 min-w-0">

            <FadeInBlock>
              <p className="text-xl leading-[2] font-light" style={{ color: '#4A5E50' }}>
                I don&apos;t think much about the world.<br />
                I mostly care about myself… and my family.
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-2xl font-semibold leading-snug" style={{ color: '#1A3020' }}>
                But even that has become a struggle now.
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-base leading-[2.1] tracking-wide" style={{ color: '#5A7060' }}>
                Why?<br />
                Because I am breathing polluted air.<br />
                And I buy my water or filter my water at home… because I don&apos;t get clean water anymore.<br />
                The ground water level is going down and down.
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-base leading-loose" style={{ color: '#5A7060' }}>
                And as I am growing older… the situation is only becoming worse.
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-2xl font-bold tracking-wide" style={{ color: '#1A3020' }}>
                Let&apos;s go back to your answer.
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-base leading-loose" style={{ color: '#5A7060' }}>
                If there is no pure air… and no clean water…<br />
                What happens to everything else?
              </p>
            </FadeInBlock>

            {/* Pink pull quote */}
            <FadeInBlock delay={0.05}>
              <div
                className="rounded-2xl px-7 py-6 space-y-3"
                style={{
                  background: 'rgba(249, 184, 203, 0.11)',
                  border: '1.5px solid rgba(249, 184, 203, 0.38)',
                }}
              >
                <p className="text-xl font-bold leading-snug" style={{ color: '#A02858' }}>
                  Does money help you breathe?
                </p>
                <p className="text-xl font-bold leading-snug" style={{ color: '#A02858' }}>
                  Does a house give you water?
                </p>
                <p className="text-lg font-semibold leading-snug" style={{ color: '#B83870' }}>
                  Can you and your family be healthy without pure air and water?
                </p>
              </div>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-base leading-loose" style={{ color: '#5A7060' }}>
                And still…<br />
                We spend our whole life trying to secure the future.<br />
                Saving. Building. Accumulating.<br />
                For our children.
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-2xl font-bold leading-snug" style={{ color: '#1A3020' }}>
                But what are we really leaving behind?
              </p>
              <p className="text-base mt-2" style={{ color: '#6A8A70' }}>
                Assets… in a place where survival itself becomes difficult?
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-base leading-loose" style={{ color: '#5A7060' }}>
                We say we care.<br />
                But if the air they breathe is worse… and the water they depend on is uncertain…<br />
                What exactly did we protect?
              </p>
            </FadeInBlock>

            {/* Blue pull quote */}
            <FadeInBlock delay={0.05}>
              <div
                className="rounded-2xl px-7 py-6"
                style={{
                  background: 'rgba(157, 212, 240, 0.1)',
                  border: '1.5px solid rgba(157, 212, 240, 0.35)',
                }}
              >
                <p className="text-lg leading-[2.1] italic" style={{ color: '#1E5A7A' }}>
                  Nature is not outside us. It is what keeps us alive.<br />
                  A mother feeds her child… so it can live.<br />
                  If that source becomes impure…<br />
                  Who suffers?<br />
                  <span className="font-semibold not-italic">Not the mother. The child.</span>
                </p>
              </div>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-sm tracking-widest uppercase font-medium" style={{ color: '#8AB090' }}>
                You already know all this. Nothing here is new.
              </p>
            </FadeInBlock>

            <FadeInBlock delay={0.1}>
              <p className="text-base leading-loose" style={{ color: '#5A7060' }}>
                The air we are struggling to breathe…<br />
                and the water we are struggling to find…<br />
                come from something we are slowly removing.
              </p>
            </FadeInBlock>

            {/* Divider */}
            <FadeInBlock slow delay={0.1}>
              <div className="flex items-center gap-4 py-2">
                <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(58, 144, 96, 0.2)' }} />
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(58, 144, 96, 0.38)' }} />
                <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(58, 144, 96, 0.2)' }} />
              </div>
            </FadeInBlock>

            {/* TREES — the moment */}
            <FadeInBlock slow delay={0.2}>
              <div className="relative py-4">
                <p
                  className="font-black tracking-tight leading-none"
                  style={{
                    fontSize: 'clamp(4.5rem, 14vw, 10rem)',
                    color: '#2A7A48',
                    textShadow: '0 4px 40px rgba(58, 144, 96, 0.22)',
                  }}
                >
                  Trees.
                </p>
                <p className="text-base font-light mt-4" style={{ color: '#6A9A70' }}>
                  Plant today… so we live tomorrow.
                </p>
              </div>
            </FadeInBlock>

            <FadeInBlock delay={0.05}>
              <p className="text-2xl font-bold tracking-wide" style={{ color: '#1A3020' }}>
                What will you do now?
              </p>
            </FadeInBlock>

            {/* Action card */}
            <FadeInBlock delay={0.05}>
              <div
                className="rounded-3xl p-8 space-y-8"
                style={{
                  background: '#FAFCFB',
                  border: '1.5px solid rgba(58, 144, 96, 0.15)',
                  boxShadow: '0 8px 48px rgba(0,0,0,0.06), 0 2px 12px rgba(0,0,0,0.03)',
                }}
              >
                <div>
                  <a
                    href="https://www.wintalltoall.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-3 rounded-full text-sm tracking-widest uppercase font-semibold transition-all mb-6"
                    style={{ color: '#3A9060', border: '1.5px solid rgba(58,144,96,0.35)' }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(58,144,96,0.07)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.background = '';
                    }}
                  >
                    Plant a Tree — somewhere it can live longer than you
                  </a>
                  <p className="text-sm mb-3" style={{ color: '#8AA890' }}>
                    Or… just pause here for a moment.
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: '#5A7A60' }}>
                    If something in you shifted while reading this… you don&apos;t need to prove it.<br /><br />
                    But if you want to leave a trace of what you felt… choose what stayed with you:
                  </p>
                </div>

                {/* Plant trees row */}
                <div className="flex flex-wrap items-center gap-3 text-base font-medium" style={{ color: '#3A5040' }}>
                  <span>I will plant</span>
                  <input
                    type="number"
                    min="1"
                    value={treeCount}
                    onChange={e => setTreeCount(e.target.value)}
                    placeholder="___"
                    className="w-20 border-b-2 bg-transparent text-center focus:outline-none py-1 placeholder-[#B8D0C0]"
                    style={{ borderColor: '#C8DECC', color: '#3A5040' }}
                  />
                  <span>tree saplings before</span>
                  <div className="relative" ref={pickerRef}>
                    <button
                      type="button"
                      onClick={() => setShowDatePicker(p => !p)}
                      className="border-b-2 bg-transparent text-center focus:outline-none py-1 min-w-[8rem] transition-colors"
                      style={{
                        borderColor: timeline ? '#3A9060' : '#C8DECC',
                        color: timeline ? '#3A5040' : '#A8C8B0',
                      }}
                    >
                      {timeline || 'when?'}
                    </button>
                    {showDatePicker && (
                      <div
                        className="absolute left-0 top-full mt-2 rounded-2xl p-4 z-30 w-64"
                        style={{
                          background: '#FFFFFF',
                          border: '1.5px solid rgba(58,144,96,0.2)',
                          boxShadow: '0 16px 40px rgba(0,0,0,0.1)',
                        }}
                      >
                        <p className="text-xs uppercase tracking-widest mb-3 font-semibold" style={{ color: '#5A8A60' }}>
                          Pick a date
                        </p>
                        <div className="flex gap-2">
                          {[
                            { label: 'Day',   value: pickerDay,   setter: setPickerDay,   opts: Array.from({ length: 31 }, (_, i) => String(i + 1)) },
                            { label: 'Month', value: pickerMonth, setter: setPickerMonth, opts: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'] },
                            { label: 'Year',  value: pickerYear,  setter: setPickerYear,  opts: Array.from({ length: 11 }, (_, i) => String(2026 + i)) },
                          ].map(col => (
                            <div key={col.label} className="flex-1">
                              <p className="text-xs mb-1 text-center" style={{ color: '#8AA890' }}>{col.label}</p>
                              <select
                                value={col.value}
                                onChange={e => col.setter(e.target.value)}
                                className="w-full rounded-lg px-1 py-1.5 text-sm focus:outline-none"
                                style={{ backgroundColor: '#F4FAF6', border: '1px solid #C8E0D0', color: '#3A5040' }}
                              >
                                <option value="">—</option>
                                {col.opts.map(o => <option key={o} value={o}>{o}</option>)}
                              </select>
                            </div>
                          ))}
                        </div>
                        <button
                          onClick={() => setShowDatePicker(false)}
                          className="mt-3 w-full rounded-xl py-2 text-xs font-bold tracking-wide hover:opacity-90 transition-opacity"
                          style={{ background: 'linear-gradient(135deg, #62C882, #3A9060)', color: '#FFFFFF' }}
                        >
                          Done
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Commitment cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cards.map(card => {
                    const isSel = selectedCard === card.type;
                    const isNothing = card.type === 'nothing';
                    return (
                      <button
                        key={card.type}
                        onClick={() => setSelectedCard(p => p === card.type ? null : card.type)}
                        className="text-left p-4 rounded-2xl text-sm leading-relaxed transition-all duration-200 cursor-pointer font-medium flex items-start gap-3"
                        style={{
                          background: isSel
                            ? isNothing ? 'rgba(220,100,100,0.07)' : 'rgba(168,230,195,0.35)'
                            : '#FFFFFF',
                          border: isSel
                            ? isNothing ? '1.5px solid rgba(200,80,80,0.38)' : '1.5px solid rgba(58,144,96,0.45)'
                            : '1.5px solid rgba(200,220,208,0.55)',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.04)',
                          color: isSel ? (isNothing ? '#A04040' : '#1A3020') : '#5A7060',
                        }}
                      >
                        <span style={{ color: isSel ? (isNothing ? '#C05050' : '#3A9060') : '#A8C0AC', marginTop: 1 }}>
                          <CardIcon type={card.type!} />
                        </span>
                        {card.label}
                      </button>
                    );
                  })}
                </div>

                <p className="text-xs tracking-wider" style={{ color: '#B0C8B8' }}>
                  No names. No right answer. Just what is real.
                </p>

                {!submitted ? (
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSubmit}
                    disabled={submitting || (!treeCount && !selectedCard)}
                    className="px-10 py-3 rounded-full text-sm tracking-widest uppercase font-bold disabled:opacity-25 cursor-pointer transition-all"
                    style={{
                      background: 'linear-gradient(135deg, #62C882, #3A9060)',
                      color: '#FFFFFF',
                      boxShadow: '0 4px 20px rgba(58,144,96,0.28)',
                    }}
                  >
                    {submitting ? 'Saving…' : 'Submit'}
                  </motion.button>
                ) : (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
                    <p className="font-black text-3xl" style={{ color: '#3A9060' }}>
                      Added.
                    </p>
                    <p className="text-sm" style={{ color: '#6A9A70' }}>Come back and update this.</p>
                    <p className="text-sm" style={{ color: '#8AB090' }}>
                      What you choose here… doesn&apos;t stay here. It quietly becomes part of something larger.
                    </p>
                    <button
                      onClick={() => router.push('/mirror')}
                      className="px-10 py-4 rounded-2xl font-black tracking-widest text-base uppercase cursor-pointer transition-all hover:opacity-90"
                      style={{
                        background: 'linear-gradient(135deg, #62C882, #3A9060)',
                        color: '#FFFFFF',
                        boxShadow: '0 6px 30px rgba(58,144,96,0.3)',
                      }}
                    >
                      See What Others Felt
                    </button>
                  </motion.div>
                )}
              </div>
            </FadeInBlock>

          </div>

          {/* ── Sticky animated sketch tree (desktop only) ── */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <AnimatedTree />
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
