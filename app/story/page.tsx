'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import FadeInBlock from '@/components/FadeInBlock';

type CardType = 'care' | 'protect' | 'tell' | 'nothing' | null;

export default function StoryPage() {
  const router = useRouter();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? scrolled / total : 0);
      setAtTop(scrolled < 80);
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
    const handleClickOutside = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setShowDatePicker(false);
      }
    };
    if (showDatePicker) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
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

  const cards: { type: CardType; label: string; emoji: string }[] = [
    { type: 'care',    emoji: '🌿', label: 'I will take care of a plant or tree in my surroundings' },
    { type: 'protect', emoji: '🌳', label: 'I will make sure one tree is not cut if I can help it' },
    { type: 'tell',    emoji: '🗣', label: 'I will tell at least one person to plant or protect a tree' },
    { type: 'nothing', emoji: '🔴', label: 'I read this… and I am choosing to do nothing' },
  ];

  return (
    <main className="relative min-h-screen" style={{ backgroundColor: '#EDE8D4' }}>
      {/* Scroll progress bar */}
      <motion.div
        className="fixed top-0 left-0 w-full h-[2px] z-50 origin-left"
        style={{ scaleX: scrollProgress, backgroundColor: '#2A4A5E', opacity: 0.6 }}
      />

      {/* Scroll cue — bouncing chevron, fades out after user scrolls */}
      <AnimatePresence>
        {atTop && (
          <motion.div
            key="scroll-cue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 pointer-events-none z-40"
          >
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              className="text-stone-400 text-2xl select-none"
            >
              ↓
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Faint tree background — desktop only */}
      <div className="hidden md:block fixed right-0 top-0 w-1/2 h-full pointer-events-none select-none z-0">
        <Image
          src="/tree2.png"
          alt=""
          fill
          className="object-contain object-right opacity-[0.07]"
        />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto px-6 py-24 space-y-14">

        <FadeInBlock>
          <p className="text-xl leading-loose text-stone-800 font-light">
            I don't think much about the world.<br />
            I mostly care about myself… and my family.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-xl leading-loose text-stone-800 font-light">
            But even that has become a struggle now.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-base leading-loose text-stone-700">
            Why?<br />
            Because I am breathing polluted air.<br />
            And I buy my water or filter my water at home… because I don't get clean water anymore.<br />
            The ground water level is going down and down.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-base leading-loose text-stone-700">
            And as I am growing older… the situation is only becoming worse.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-xl leading-loose text-stone-900 font-semibold">
            Let's go back to your answer.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-base leading-loose text-stone-700">
            If there is no pure air… and no clean water…<br />
            What happens to everything else?
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-xl font-semibold text-stone-900 border-l-4 border-[#2A4A5E]/40 pl-5 leading-relaxed">
            Does money help you breathe?<br />
            Does a house give you water?<br />
            Can you and your family be healthy without pure air and water?
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-base leading-loose text-stone-700">
            And still…<br />
            We spend our whole life trying to secure the future.<br />
            Saving. Building. Accumulating.<br />
            For our children.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-xl font-semibold text-stone-900 leading-relaxed">
            But what are we really leaving behind?<br />
            Assets… in a place where survival itself becomes difficult?
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-base leading-loose text-stone-700">
            We say we care.<br />
            But if the air they breathe is worse… and the water they depend on is uncertain…<br />
            What exactly did we protect?
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-lg italic text-center text-stone-700 leading-loose">
            Nature is not outside us. It is what keeps us alive.<br />
            A mother feeds her child… so it can live.<br />
            If that source becomes impure…<br />
            Who suffers?<br />
            Not the mother. The child.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-base leading-loose text-stone-600">
            You already know all this. Nothing here is new.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.2}>
          <p className="text-base leading-loose text-stone-700">
            The air we are struggling to breathe…<br />
            and the water we are struggling to find…<br />
            come from something we are slowly removing.
          </p>
        </FadeInBlock>

        {/* Visual pause before climax */}
        <FadeInBlock slow delay={0.1}>
          <div className="w-12 h-px bg-[#2A4A5E]/30 mx-auto" />
        </FadeInBlock>

        {/* "Trees." — large, slow */}
        <FadeInBlock slow delay={0.2}>
          <p className="text-6xl font-bold text-[#2A4A5E] tracking-tight">
            Trees.
          </p>
          <p className="text-lg text-stone-700 font-light mt-3">
            Plant today… so we live tomorrow.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-xl text-stone-800 font-semibold">
            What will you do now?
          </p>
        </FadeInBlock>

        {/* Action section */}
        <FadeInBlock delay={0.1}>
          <div
            className="rounded-2xl p-8 space-y-8 border border-[#c8d8c0]"
            style={{ backgroundColor: '#DCE8D4' }}
          >
            <div>
              <a
                href="https://www.wintalltoall.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[#2A4A5E] border border-[#2A4A5E] px-8 py-3 rounded-full text-sm tracking-widest uppercase font-semibold hover:bg-[#2A4A5E] hover:text-white transition-colors mb-6"
              >
                🌱 Plant a Tree — somewhere it can live longer than you
              </a>

              <p className="text-stone-700 text-sm mb-4">
                Or… just pause here for a moment.
              </p>

              <p className="text-stone-700 text-sm leading-relaxed">
                If something in you shifted while reading this… you don't need to prove it.<br /><br />
                But if you want to leave a trace of what you felt… choose what stayed with you:
              </p>
            </div>

            {/* Plant trees input */}
            <div className="flex flex-wrap items-center gap-3 text-stone-800 text-base font-medium">
              <span>I will plant</span>
              <input
                type="number"
                min="1"
                value={treeCount}
                onChange={e => setTreeCount(e.target.value)}
                placeholder="___"
                className="w-20 border-b-2 border-stone-500 bg-transparent text-center focus:outline-none focus:border-[#2A4A5E] placeholder-stone-400 py-1"
              />
              <span>tree saplings before</span>
              <div className="relative" ref={pickerRef}>
                <button
                  type="button"
                  onClick={() => setShowDatePicker(prev => !prev)}
                  className={`border-b-2 bg-transparent text-center focus:outline-none py-1 min-w-[8rem] transition-colors ${
                    timeline ? 'border-[#2A4A5E] text-stone-800' : 'border-stone-500 text-stone-400'
                  }`}
                >
                  {timeline || 'when?'}
                </button>
                {showDatePicker && (
                  <div className="absolute left-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-stone-200 p-4 z-30 w-64">
                    <p className="text-xs text-stone-500 uppercase tracking-widest mb-3 font-semibold">Pick a date</p>
                    <div className="flex gap-2">
                      <div className="flex-1">
                        <p className="text-xs text-stone-400 mb-1 text-center">Day</p>
                        <select
                          value={pickerDay}
                          onChange={e => setPickerDay(e.target.value)}
                          className="w-full border border-stone-200 rounded-lg px-1 py-1.5 text-sm text-stone-800 bg-white focus:outline-none focus:border-[#2A4A5E]"
                        >
                          <option value="">—</option>
                          {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
                            <option key={d} value={String(d)}>{d}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-stone-400 mb-1 text-center">Month</p>
                        <select
                          value={pickerMonth}
                          onChange={e => setPickerMonth(e.target.value)}
                          className="w-full border border-stone-200 rounded-lg px-1 py-1.5 text-sm text-stone-800 bg-white focus:outline-none focus:border-[#2A4A5E]"
                        >
                          <option value="">—</option>
                          {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].map(m => (
                            <option key={m} value={m}>{m}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-stone-400 mb-1 text-center">Year</p>
                        <select
                          value={pickerYear}
                          onChange={e => setPickerYear(e.target.value)}
                          className="w-full border border-stone-200 rounded-lg px-1 py-1.5 text-sm text-stone-800 bg-white focus:outline-none focus:border-[#2A4A5E]"
                        >
                          <option value="">—</option>
                          {Array.from({ length: 11 }, (_, i) => 2026 + i).map(y => (
                            <option key={y} value={String(y)}>{y}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <button
                      onClick={() => setShowDatePicker(false)}
                      className="mt-3 w-full bg-[#2A4A5E] text-white text-xs rounded-xl py-2 font-semibold tracking-wide hover:bg-[#1e3849] transition-colors"
                    >
                      Done
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Card options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cards.map(card => (
                <button
                  key={card.type}
                  onClick={() => setSelectedCard(prev => prev === card.type ? null : card.type)}
                  className={`text-left p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer font-medium ${
                    selectedCard === card.type
                      ? 'border-[#2A4A5E] bg-[#2A4A5E] text-white'
                      : 'border-[#b8c8b0] bg-white/70 text-stone-700 hover:border-[#2A4A5E]'
                  }`}
                >
                  <span className="mr-2">{card.emoji}</span>
                  {card.label}
                </button>
              ))}
            </div>

            <p className="text-xs text-stone-600">
              (No names. No right answer. Just what is real.)
            </p>

            {!submitted ? (
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                disabled={submitting || (!treeCount && !selectedCard)}
                className="bg-[#2A4A5E] text-white px-8 py-3 rounded-full text-sm tracking-widest uppercase font-semibold disabled:opacity-40 hover:bg-[#1e3849] transition-colors cursor-pointer"
              >
                {submitting ? 'Saving…' : 'Submit'}
              </motion.button>
            ) : (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                <p className="text-[#2A4A5E] font-bold text-lg">Added.</p>
                <p className="text-stone-700 text-sm">Come back and update this.</p>
                <p className="text-stone-600 text-sm">
                  What you choose here… doesn't stay here. It quietly becomes part of something larger.
                </p>
                <button
                  onClick={() => router.push('/mirror')}
                  className="mt-2 bg-[#3a7d44] text-white px-12 py-4 rounded-full tracking-widest text-base uppercase font-bold hover:bg-[#2d6435] active:scale-95 transition-all cursor-pointer shadow-md"
                >
                  See What Others Felt
                </button>
              </motion.div>
            )}
          </div>
        </FadeInBlock>


      </div>
    </main>
  );
}
