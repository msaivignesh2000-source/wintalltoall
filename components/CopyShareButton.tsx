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
    } catch {
      const el = document.createElement('textarea');
      el.value = SHARE_TEXT;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <button
      onClick={handleCopy}
      className="px-10 py-4 rounded-2xl font-bold tracking-widest text-sm uppercase cursor-pointer transition-all hover:opacity-90"
      style={{
        background: copied
          ? 'linear-gradient(135deg, #3A9060, #2A7848)'
          : 'linear-gradient(135deg, #62C882, #3A9060)',
        color: '#FFFFFF',
        boxShadow: copied
          ? '0 4px 20px rgba(42,120,72,0.35)'
          : '0 4px 20px rgba(58,144,96,0.3)',
      }}
    >
      {copied ? '✓ Copied to clipboard!' : 'Copy & Share Message'}
    </button>
  );
}
