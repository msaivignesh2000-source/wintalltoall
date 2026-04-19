import Image from 'next/image';
import FadeInBlock from '@/components/FadeInBlock';
import CopyShareButton from '@/components/CopyShareButton';

function FloralAccent({ className, rotate = 0 }: { className?: string; rotate?: number }) {
  return (
    <svg
      viewBox="0 0 180 220"
      className={className}
      fill="none"
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      {/* Leaf body */}
      <path d="M90 8 C148 28 175 98 90 212 C5 98 32 28 90 8Z" fill="#C8E8C0" opacity="0.35" />
      {/* Midrib */}
      <path d="M90 8 L90 212" stroke="#A8D0A0" strokeWidth="1.2" opacity="0.4" />
      {/* Side veins */}
      <path d="M90 58 C115 64 132 76 142 92" stroke="#A8D0A0" strokeWidth="0.9" opacity="0.35" fill="none" />
      <path d="M90 58 C65 64 48 76 38 92" stroke="#A8D0A0" strokeWidth="0.9" opacity="0.35" fill="none" />
      <path d="M90 110 C120 120 135 136 138 156" stroke="#A8D0A0" strokeWidth="0.9" opacity="0.3" fill="none" />
      <path d="M90 110 C60 120 45 136 42 156" stroke="#A8D0A0" strokeWidth="0.9" opacity="0.3" fill="none" />
      {/* Tiny dot clusters */}
      <circle cx="90" cy="50" r="2.5" fill="#F9B8CB" opacity="0.5" />
      <circle cx="80" cy="40" r="1.8" fill="#9DD4F0" opacity="0.45" />
      <circle cx="100" cy="44" r="1.8" fill="#9DD4F0" opacity="0.45" />
    </svg>
  );
}

export default function ConnectPage() {
  return (
    <main className="relative min-h-screen px-6 py-24 overflow-hidden" style={{ backgroundColor: '#FFF8F5' }}>

      {/* Soft background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-24 -right-20 w-[440px] h-[440px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(249,180,200,0.28) 0%, transparent 65%)', animation: 'floatBlob 14s ease-in-out infinite' }}
        />
        <div
          className="absolute -bottom-20 -left-16 w-[380px] h-[380px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(160,215,248,0.22) 0%, transparent 65%)', animation: 'floatBlob 18s ease-in-out -6s infinite' }}
        />
        <div
          className="absolute top-1/2 -right-10 w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(168,230,195,0.2) 0%, transparent 65%)', animation: 'floatBlob 12s ease-in-out -3s infinite' }}
        />
      </div>

      {/* Floral leaf decorations */}
      <FloralAccent className="absolute -top-8 -right-4 w-44 h-auto pointer-events-none select-none" rotate={-22} />
      <FloralAccent className="absolute top-28 -left-8 w-36 h-auto pointer-events-none select-none" rotate={38} />
      <FloralAccent className="absolute bottom-12 -right-6 w-40 h-auto pointer-events-none select-none" rotate={158} />
      <FloralAccent className="absolute -bottom-4 left-10 w-32 h-auto pointer-events-none select-none" rotate={-128} />

      <div className="relative z-10 max-w-xl mx-auto space-y-12 text-center">

        <FadeInBlock>
          <Image
            src="/Logo.png"
            alt="WINTALLtoALL"
            width={90}
            height={90}
            className="mx-auto mb-5 drop-shadow-md"
          />
          <h1
            className="text-4xl font-black tracking-tight"
            style={{
              background: 'linear-gradient(175deg, #1A2E20 0%, #3A9060 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            WINTALLtoALL
          </h1>
        </FadeInBlock>

        <FadeInBlock delay={0.08}>
          <p className="text-base leading-relaxed" style={{ color: '#5A6A5A' }}>
            This is not a campaign. This is not an organisation.<br />
            Just people who decided not to ignore anymore.
          </p>
        </FadeInBlock>

        {/* Divider */}
        <FadeInBlock delay={0.08}>
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(58,144,96,0.18)' }} />
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(249,184,203,0.7)' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'rgba(157,212,240,0.7)' }} />
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(249,184,203,0.7)' }} />
            <div className="flex-1 h-px" style={{ backgroundColor: 'rgba(58,144,96,0.18)' }} />
          </div>
        </FadeInBlock>

        {/* Social links */}
        <FadeInBlock delay={0.08}>
          <div className="space-y-4 text-base font-medium">
            {[
              { href: 'mailto:mail@wintalltoall.org',                   label: 'mail@wintalltoall.org',   prefix: '✉',         prefixColor: '#C07080' },
              { href: 'https://www.instagram.com/wintalltoallenglish/', label: '@wintalltoallenglish',    prefix: 'Instagram',  prefixColor: '#A060A0' },
              { href: 'https://x.com/wintalltoall',                     label: '@wintalltoall',           prefix: 'X / Twitter',prefixColor: '#4080C0' },
              { href: 'https://www.youtube.com/@wintalltoallenglish',   label: '@wintalltoallenglish',    prefix: 'YouTube',    prefixColor: '#C04040' },
            ].map(({ href, label, prefix, prefixColor }) => (
              <p key={href}>
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-2 transition-colors group"
                  style={{ color: '#2C3A30' }}
                >
                  <span
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: prefixColor, opacity: 0.75 }}
                  >
                    {prefix}
                  </span>
                  <span
                    className="underline underline-offset-4 group-hover:opacity-75 transition-opacity"
                    style={{ textDecorationColor: 'rgba(58,144,96,0.3)' }}
                  >
                    {label}
                  </span>
                </a>
              </p>
            ))}
          </div>
        </FadeInBlock>

        <FadeInBlock delay={0.08}>
          <div
            className="rounded-2xl p-6 text-sm leading-relaxed"
            style={{
              background: 'rgba(168, 230, 195, 0.1)',
              border: '1.5px solid rgba(58, 144, 96, 0.18)',
              color: '#4A6A52',
            }}
          >
            If this stayed with you… you&apos;re already part of it.<br />
            If this made you pause… don&apos;t keep it to yourself.<br />
            <span className="font-bold" style={{ color: '#3A9060' }}>Let one more person feel this.</span>
          </div>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <CopyShareButton />
        </FadeInBlock>

      </div>
    </main>
  );
}
