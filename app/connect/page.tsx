import Image from 'next/image';
import FadeInBlock from '@/components/FadeInBlock';
import CopyShareButton from '@/components/CopyShareButton';

export default function ConnectPage() {
  return (
    <main className="min-h-screen px-6 py-24" style={{ backgroundColor: '#EDE8D4' }}>
      <div className="max-w-xl mx-auto space-y-12 text-center">

        <FadeInBlock>
          <Image
            src="/Logo.png"
            alt="WINTALLtoALL"
            width={88}
            height={88}
            className="mx-auto mb-6"
          />
          <h1 className="text-2xl font-bold tracking-wide text-stone-900">
            WINTALLtoALL
          </h1>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-base text-stone-700 leading-relaxed">
            This is not a campaign. This is not an organisation.<br />
            Just people who decided not to ignore anymore.
          </p>
        </FadeInBlock>

        {/* Social links */}
        <FadeInBlock delay={0.1}>
          <div className="space-y-4 text-base text-stone-700 font-medium">
            <p>
              <a href="mailto:mail@wintalltoall.org" className="hover:text-[#2A4A5E] transition-colors underline underline-offset-4">
                ✉ mail@wintalltoall.org
              </a>
            </p>
            <p>
              <a
                href="https://www.instagram.com/wintalltoallenglish/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2A4A5E] transition-colors underline underline-offset-4"
              >
                Instagram — @wintalltoallenglish
              </a>
            </p>
            <p>
              <a
                href="https://x.com/wintalltoall"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2A4A5E] transition-colors underline underline-offset-4"
              >
                X — @wintalltoall
              </a>
            </p>
            <p>
              <a
                href="https://www.youtube.com/@wintalltoallenglish"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#2A4A5E] transition-colors underline underline-offset-4"
              >
                YouTube — @wintalltoallenglish
              </a>
            </p>
          </div>
        </FadeInBlock>

        <FadeInBlock delay={0.1}>
          <p className="text-stone-700 text-base leading-relaxed">
            If this stayed with you… you're already part of it.<br />
            If this made you pause… don't keep it to yourself.<br />
            Let one more person feel this.
          </p>
        </FadeInBlock>

        <FadeInBlock delay={0.15}>
          <CopyShareButton />
        </FadeInBlock>

      </div>
    </main>
  );
}
