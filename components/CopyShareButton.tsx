'use client';
import { useState } from 'react';

const SHARE_TEXT = `Tell me this honestly…
You can choose only two:
1. Money, house, comfort
2. Healthy life
3. Pure air
4. Pure water

What will you choose?

Now think again…
If there is no clean air and no water, what will the other two even mean?

We are slowly losing what we cannot replace.
If this made you pause even for a moment… plant one tree.

https://wintalltoall.org`;

export default function CopyShareButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SHARE_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback for older browsers
      const el = document.createElement('textarea');
      el.value = SHARE_TEXT;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="border-2 border-[#2A4A5E] text-[#2A4A5E] px-8 py-3 rounded-full tracking-widest text-sm uppercase font-semibold hover:bg-[#2A4A5E] hover:text-white transition-colors"
    >
      {copied ? 'Copied.' : '[ COPY & SHARE MESSAGE ]'}
    </button>
  );
}
