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

function StatIcon({ d, color }: { d: string; color: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      className="flex-shrink-0"
    >
      <path d={d} />
    </svg>
  );
}

const goldText: React.CSSProperties = {
  background: 'linear-gradient(135deg, #C89A3C 0%, #F0C060 50%, #C89A3C 100%)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export default function MirrorPage() {
  const router = useRouter();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch('/api/commitments')
      .then(r => r.json())
      .then(setStats)
      .catch(() => setStats({ trees_promised: 0, care: 0, protect: 0, tell: 0, nothing: 0 }));
  }, []);

  const statItems = [
    { label: 'Trees people promised to plant', key: 'trees_promised' as const, green: true,
      icon: 'M12 2a10 10 0 0 0-4 19.13V22h8v-.87A10 10 0 0 0 12 2z' },
    { label: 'People taking care of a tree',   key: 'care' as const,          green: true,
      icon: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z' },
    { label: 'Trees being protected',          key: 'protect' as const,       green: true,
      icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' },
    { label: 'People who will tell someone',   key: 'tell' as const,          green: true,
      icon: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z' },
    { label: 'People who chose to do nothing', key: 'nothing' as const,       green: false,
      icon: 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0zM12 9v4M12 17h.01' },
  ];

  return (
    <main className="relative min-h-screen px-6 py-24" style={{ backgroundColor: '#F4FBF7' }}>

      {/* Soft floating blobs */}
      <div
        className="absolute top-0 right-0 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 230, 195, 0.28) 0%, transparent 60%)',
          animation: 'floatBlob 16s ease-in-out infinite',
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(157, 212, 240, 0.22) 0%, transparent 60%)',
          animation: 'floatBlob 20s ease-in-out -8s infinite',
        }}
      />
      <div
        className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(249, 184, 203, 0.15) 0%, transparent 60%)',
          animation: 'floatBlob 13s ease-in-out -4s infinite',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto space-y-12">

        <FadeInBlock>
          <p className="text-xs tracking-[0.35em] uppercase font-bold mb-4" style={{ color: '#6AAA80' }}>
            Mirror
          </p>
          <h1 className="text-3xl font-black leading-snug" style={{ color: '#1A3020' }}>
            This is not just<br />what others felt.
          </h1>
          <p className="text-lg font-light mt-2" style={{ color: '#5A8A6A' }}>
            This now includes you.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.05}>
          <div className="space-y-3">
            {statItems.map((item) => (
              <div
                key={item.key}
                className="flex items-center justify-between px-6 py-5 rounded-2xl"
                style={{
                  background: '#FFFFFF',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.05)',
                  border: '1px solid rgba(190, 225, 205, 0.6)',
                }}
              >
                <div className="flex items-center gap-3 flex-1 pr-4">
                  <StatIcon d={item.icon} color={item.green ? '#5AAA70' : '#C07070'} />
                  <p className="text-sm font-medium" style={{ color: '#4A6A52' }}>{item.label}</p>
                </div>
                <p
                  className="text-3xl font-black flex-shrink-0 tabular-nums"
                  style={{
                    color: item.green ? '#2A8A48' : '#C05050',
                    animation: item.green ? 'softPulse 4s ease-in-out infinite' : 'none',
                  }}
                >
                  {stats ? <StatsCounter target={stats[item.key]} /> : '—'}
                </p>
              </div>
            ))}
          </div>
        </FadeInBlock>

        <FadeInBlock delay={0.05}>
          <p className="text-sm leading-relaxed" style={{ color: '#6A8A72' }}>
            No names. No identities.<br />
            Just a quiet reflection of what we are becoming.<br />
            Take a moment… and look at it.
          </p>
          <p className="text-base mt-4 font-bold" style={goldText}>
            This is not data. This is direction.
          </p>
        </FadeInBlock>

        {/* Gallery */}
        <FadeInBlock delay={0.05}>
          <p className="text-xs tracking-[0.35em] uppercase font-bold mb-6" style={{ color: '#6AAA80' }}>
            What this looks like… in real life.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            <div
              className="rounded-2xl overflow-hidden aspect-square relative"
              style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
            >
              <Image src="/tree1.png" alt="People planting trees together" fill className="object-cover" />
            </div>
            <div
              className="rounded-2xl aspect-square flex items-center justify-center"
              style={{
                background: 'rgba(168, 230, 195, 0.14)',
                border: '1.5px dashed rgba(58, 144, 96, 0.3)',
              }}
            >
              <p className="text-xs text-center px-4 font-medium leading-relaxed" style={{ color: '#5A8A6A' }}>
                Your photo<br />could be here.
              </p>
            </div>
            <div
              className="rounded-2xl aspect-square flex items-center justify-center"
              style={{
                background: 'rgba(157, 212, 240, 0.1)',
                border: '1px solid rgba(157, 212, 240, 0.3)',
              }}
            >
              <p className="text-xs text-center px-4 font-medium leading-relaxed" style={{ color: '#4A7A9A' }}>
                Every tree<br />begins here.
              </p>
            </div>
          </div>
          <p className="text-sm font-semibold mt-4 italic" style={{ color: '#6A9A72' }}>
            This is how it begins.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.05}>
          <div className="flex justify-center pt-4">
            <button
              onClick={() => router.push('/connect')}
              className="px-12 py-4 rounded-2xl font-black tracking-widest text-base uppercase cursor-pointer hover:opacity-90 transition-opacity"
              style={{
                background: 'linear-gradient(135deg, #62C882, #3A9060)',
                color: '#FFFFFF',
                boxShadow: '0 6px 30px rgba(58, 144, 96, 0.3)',
              }}
            >
              Join the Community
            </button>
          </div>
        </FadeInBlock>

      </div>
    </main>
  );
}
