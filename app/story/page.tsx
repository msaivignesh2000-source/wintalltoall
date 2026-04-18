'use client';
import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import FadeInBlock from '@/components/FadeInBlock';

type CardType = 'care' | 'protect' | 'tell' | 'nothing' | null;

export default function StoryPage() {
  const router = useRouter();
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
          <p className="text-base leading-loose text-stone-700">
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
          <p className="text-base leading-loose text-stone-800 font-medium">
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
          <p className="text-base leading-loose text-stone-700 italic">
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
              <input
                type="text"
                value={timeline}
                onChange={e => setTimeline(e.target.value)}
                placeholder="when?"
                className="w-36 border-b-2 border-stone-500 bg-transparent text-center focus:outline-none focus:border-[#2A4A5E] placeholder-stone-400 py-1"
              />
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
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                <p className="text-[#2A4A5E] font-bold text-lg">Added.</p>
                <p className="text-stone-700 text-sm">Come back and update this.</p>
                <p className="text-stone-600 text-sm mt-4">
                  What you choose here… doesn't stay here. It quietly becomes part of something larger.
                </p>
              </motion.div>
            )}
          </div>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <div className="flex justify-center pt-4">
            <button
              onClick={() => router.push('/mirror')}
              className="border-2 border-[#2A4A5E] text-[#2A4A5E] px-10 py-3 rounded-full tracking-widest text-sm uppercase font-semibold hover:bg-[#2A4A5E] hover:text-white transition-colors cursor-pointer"
            >
              See What Others Felt
            </button>
          </div>
        </FadeInBlock>

      </div>
    </main>
  );
}
