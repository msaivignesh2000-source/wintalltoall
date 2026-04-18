'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import FadeInBlock from '@/components/FadeInBlock';
import StatsCounter from '@/components/StatsCounter';

interface Stats {
  trees_promised: number;
  care: number;
  protect: number;
  tell: number;
  nothing: number;
}

export default function MirrorPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/commitments')
      .then(r => r.json())
      .then(setStats)
      .catch(() => setStats({ trees_promised: 0, care: 0, protect: 0, tell: 0, nothing: 0 }));
  }, []);

  return (
    <main className="min-h-screen px-6 py-24" style={{ backgroundColor: '#E6EFDF' }}>
      <div className="max-w-2xl mx-auto space-y-12">

        <FadeInBlock>
          <p className="text-xs tracking-[0.3em] text-stone-600 uppercase mb-4 font-semibold">Mirror</p>
          <h1 className="text-2xl font-semibold text-stone-900 leading-relaxed">
            This is not just what others felt.<br />
            This now includes you.
          </h1>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <div className="space-y-4 text-base text-stone-800">
            <p>
              🌱 Trees people promised to plant —{' '}
              <span className="font-bold text-[#2A4A5E] text-lg">
                {stats ? <StatsCounter target={stats.trees_promised} /> : '—'}
              </span>
            </p>
            <p>
              🌿 People taking care of a tree —{' '}
              <span className="font-bold text-[#2A4A5E] text-lg">
                {stats ? <StatsCounter target={stats.care} /> : '—'}
              </span>
            </p>
            <p>
              🌳 Trees being protected —{' '}
              <span className="font-bold text-[#2A4A5E] text-lg">
                {stats ? <StatsCounter target={stats.protect} /> : '—'}
              </span>
            </p>
            <p>
              🗣 People who will tell someone else —{' '}
              <span className="font-bold text-[#2A4A5E] text-lg">
                {stats ? <StatsCounter target={stats.tell} /> : '—'}
              </span>
            </p>
            <p>
              🔴 People who chose to do nothing —{' '}
              <span className="font-bold text-stone-600 text-lg">
                {stats ? <StatsCounter target={stats.nothing} /> : '—'}
              </span>
            </p>
          </div>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-sm text-stone-700 leading-relaxed">
            No names. No identities.<br />
            Just a quiet reflection of what we are becoming.<br />
            Take a moment… and look at it.
          </p>
          <p className="text-sm text-stone-700 mt-4 italic font-medium">
            This is not data. This is direction.
          </p>
        </FadeInBlock>

        {/* Gallery */}
        <FadeInBlock delay={0.1}>
          <p className="text-xs tracking-[0.3em] text-stone-600 uppercase mb-6 font-semibold">
            What this looks like… in real life.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl overflow-hidden aspect-square relative">
              <Image
                src="/tree1.png"
                alt="People planting trees together"
                fill
                className="object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square relative flex items-center justify-center border-2 border-dashed border-[#2A4A5E]/30" style={{ backgroundColor: '#DCE8D4' }}>
              <p className="text-[#2A4A5E] text-xs text-center px-4 font-medium leading-relaxed">
                Your photo<br />could be here.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square relative flex items-center justify-center" style={{ backgroundColor: '#EDE8D4' }}>
              <p className="text-stone-600 text-xs text-center px-4 font-medium leading-relaxed">
                Every tree<br />begins here.
              </p>
            </div>
          </div>
          <p className="text-sm text-stone-700 font-medium mt-4 italic">
            This is how it begins.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <div className="flex justify-center pt-4">
            <button
              onClick={() => router.push('/connect')}
              className="bg-[#2A4A5E] text-white px-10 py-3 rounded-full tracking-widest text-sm uppercase font-semibold hover:bg-[#1e3849] transition-colors cursor-pointer"
            >
              Join the Community
            </button>
          </div>
        </FadeInBlock>

      </div>
    </main>
  );
}
