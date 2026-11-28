// Link preview image (WhatsApp, LinkedIn, Slack, iMessage, X…), 1200×630.
// Applies to every page unless a page provides its own.
import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = "Sanskriti Pamnani — product designer portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Satori needs a TTF/OTF; ask Google Fonts for DM Mono (only the glyphs used).
async function loadDmMono(weight: 400 | 500, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=DM+Mono:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null; // fall back to the built-in font rather than failing the build
  }
}

const LABEL = "sanskriti's portfolio";
const NAME = 'Sanskriti Pamnani';
const ROLE = 'Product designer';
const SKILLS = 'Research · UX · Visual design';
const PROJECTS = ['Planefold', 'Klenzaa', 'Saheli'];

export default async function OpengraphImage() {
  const beaver = await readFile(join(process.cwd(), 'public/images/og-beaver.png'));
  const beaverSrc = `data:image/png;base64,${beaver.toString('base64')}`;

  const allText = [LABEL, NAME, ROLE, SKILLS, ...PROJECTS, 'Selected work'].join('');
  const [regular, medium] = await Promise.all([loadDmMono(400, allText), loadDmMono(500, allText)]);
  const fonts = [
    regular && { name: 'DM Mono', data: regular, weight: 400 as const, style: 'normal' as const },
    medium && { name: 'DM Mono', data: medium, weight: 500 as const, style: 'normal' as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 400 | 500; style: 'normal' }[];

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#F9FAF5',
          fontFamily: 'DM Mono',
          color: '#111110',
          padding: '64px 72px',
          position: 'relative',
        }}
      >
        {/* Text column */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 720 }}>
          <div style={{ display: 'flex', fontSize: 26, color: '#6B6B68' }}>{LABEL}</div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', fontSize: 78, fontWeight: 500, letterSpacing: -2, lineHeight: 1.05 }}>
              {NAME}
            </div>
            <div style={{ display: 'flex', fontSize: 34, color: '#111110', marginTop: 26 }}>{ROLE}</div>
            <div style={{ display: 'flex', fontSize: 28, color: '#6B6B68', marginTop: 10 }}>{SKILLS}</div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 24 }}>
            <div style={{ display: 'flex', color: '#999994', marginRight: 6 }}>Selected work</div>
            {PROJECTS.map((p) => (
              <div
                key={p}
                style={{
                  display: 'flex',
                  padding: '8px 18px',
                  borderRadius: 999,
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #E5E4E0',
                  color: '#111110',
                }}
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* Beaver, bottom-right, on a soft green ground */}
        <div
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: 420,
            height: 150,
            backgroundColor: '#E8F5D8',
            borderTopLeftRadius: 999,
            display: 'flex',
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beaverSrc}
          alt=""
          width={380}
          height={284}
          style={{ position: 'absolute', right: 40, bottom: 70 }}
        />
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined }
  );
}
