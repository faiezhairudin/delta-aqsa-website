import React from 'react';
import type { Pose } from '../bacaanSolat';

/** Ilustrasi orang bersolat (tanpa wajah) bagi setiap gerakan. Dilukis dalam SVG supaya tajam dan ringan. */
const KULIT = '#d8a07a';
const KULIT_GELAP = '#bd835d';
const JUBAH = '#f7f0de';
const LIPAT = '#d8caa6';
const LENGAN = '#eadfc3';
const KOPIAH = '#ffffff';
const RAMBUT = '#2c2019';

const lengan = (d: string, warna = LENGAN) => (
  <>
    <path d={d} fill="none" stroke={LIPAT} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={warna} strokeWidth={15.5} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

const lipat = (d: string) => <path d={d} fill="none" stroke={LIPAT} strokeWidth={2} strokeLinecap="round" />;

const KepalaDepan: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-6} y={10} width={12} height={16} rx={5} fill={KULIT_GELAP} />
    <circle cx={-15.5} cy={2} r={3.5} fill={KULIT_GELAP} />
    <circle cx={15.5} cy={2} r={3.5} fill={KULIT_GELAP} />
    <path d="M-15 -4 C-15 12 -8 19 0 19 C8 19 15 12 15 -4 Z" fill={KULIT} />
    <path d="M-15.5 -1 V-7 H15.5 V-1 C10 -4 -10 -4 -15.5 -1 Z" fill={RAMBUT} />
    <path d="M-16 -5 C-16 -21 -9 -24 0 -24 C9 -24 16 -21 16 -5 C8 -8 -8 -8 -16 -5 Z" fill={KOPIAH} />
    <path d="M-15.6 -10 C-8 -13 8 -13 15.6 -10" fill="none" stroke={LIPAT} strokeWidth={1.5} />
  </g>
);

/** Kepala dari sisi, memandang ke kanan. putar = darjah tunduk. */
const KepalaSisi: React.FC<{ x: number; y: number; putar?: number }> = ({ x, y, putar = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${putar})`}>
    <path d="M-8 6 L-9 24 L5 24 L6 10 Z" fill={KULIT_GELAP} />
    <path d="M-14 -5 C-15 8 -9 14 -2 16 C3 19 11 18 12 12 L13 6 L17 4 L14 -5 Z" fill={KULIT} />
    <path d="M-15 -7 H5 V-1 H0 V4 H-4 C-6 10 -11 11 -13 6 Z" fill={RAMBUT} />
    <circle cx={-2} cy={4} r={3.6} fill={KULIT_GELAP} />
    <path d="M-16 -4 C-17 -20 -9 -24 0 -24 C9 -24 16 -20 15 -5 C6 -7 -7 -7 -16 -4 Z" fill={KOPIAH} />
    <path d="M-16 -9 C-7 -12 6 -12 15 -10" fill="none" stroke={LIPAT} strokeWidth={1.5} />
  </g>
);

const JubahBerdiri = () => (
  <>
    <ellipse cx={107} cy={203} rx={11} ry={5} fill={KULIT} />
    <ellipse cx={133} cy={203} rx={11} ry={5} fill={KULIT} />
    <path d="M108 74 C97 76 91 81 90 92 L85 199 C96 204 144 204 155 199 L150 92 C149 81 143 76 132 74 C127 80 113 80 108 74 Z" fill={JUBAH} />
    {lipat('M104 150 L101 198')}
    {lipat('M136 150 L139 198')}
    {lipat('M120 80 V102')}
  </>
);

const DudukSisi: React.FC<{ jari?: boolean }> = ({ jari }) => (
  <>
    {/* Tapak kaki dan betis di bawah badan */}
    <path d="M66 190 C60 190 57 203 63 205 H84 V194 Z" fill={KULIT} />
    <path d="M78 205 C70 196 72 176 80 166 C84 138 84 118 96 108 C103 102 116 103 121 110 C126 124 122 146 124 160 C142 162 162 170 168 184 C172 194 168 205 158 205 Z" fill={JUBAH} />
    {lipat('M82 190 C106 192 134 190 158 194')}
    {lipat('M92 168 C102 172 114 170 124 161')}
    <KepalaSisi x={110} y={82} />
    {lengan('M106 118 L104 146 L138 163')}
    <ellipse cx={149} cy={167} rx={9} ry={5.5} transform="rotate(18 149 167)" fill={KULIT} />
    {jari && <path d="M152 165 L170 163" stroke={KULIT} strokeWidth={4.5} strokeLinecap="round" />}
  </>
);

const POSE: Record<Pose, React.ReactNode> = {
  takbir: (
    <>
      <JubahBerdiri />
      <KepalaDepan x={120} y={54} />
      {lengan('M97 91 L76 113 L83 77')}
      {lengan('M143 91 L164 113 L157 77')}
      {/* Tapak tangan terbuka separas telinga */}
      <path d="M77 67 L76 49 Q78 44 81 47 Q84 41 87 46 Q91 44 91 50 L90 67 Q84 71 77 67 Z" fill={KULIT} />
      <path d="M163 67 L164 49 Q162 44 159 47 Q156 41 153 46 Q149 44 149 50 L150 67 Q156 71 163 67 Z" fill={KULIT} />
    </>
  ),
  qiam: (
    <>
      <JubahBerdiri />
      <KepalaDepan x={120} y={54} />
      {lengan('M144 91 L152 125 L128 124')}
      <ellipse cx={116} cy={124} rx={9} ry={6} fill={KULIT_GELAP} />
      {lengan('M96 91 L88 123 L110 117')}
      <ellipse cx={123} cy={116} rx={10} ry={6} fill={KULIT} />
    </>
  ),
  iktidal: (
    <>
      <JubahBerdiri />
      <KepalaDepan x={120} y={54} />
      {lengan('M96 91 L85 122 L84 146')}
      {lengan('M144 91 L155 122 L156 146')}
      <ellipse cx={84} cy={159} rx={6} ry={9} fill={KULIT} />
      <ellipse cx={156} cy={159} rx={6} ry={9} fill={KULIT} />
    </>
  ),
  rukuk: (
    <>
      <path d="M80 205 C78 197 84 195 94 196 L112 200 Q116 205 110 205 Z" fill={KULIT} />
      <KepalaSisi x={183} y={103} putar={84} />
      <path d="M74 198 L72 112 C72 94 82 88 98 89 L152 91 C164 92 167 100 166 108 C165 118 158 121 148 121 L116 124 C110 126 109 132 109 140 L108 198 C98 202 84 202 74 198 Z" fill={JUBAH} />
      {lipat('M92 150 L90 198')}
      {lipat('M109 130 C104 126 98 124 92 124')}
      {lengan('M150 106 L134 132 L117 147')}
      <ellipse cx={107} cy={155} rx={6.5} ry={9} transform="rotate(28 107 155)" fill={KULIT} />
    </>
  ),
  sujud: (
    <>
      <path d="M50 205 C46 196 50 187 57 188 L70 196 V205 Z" fill={KULIT} />
      <KepalaSisi x={184} y={187} putar={98} />
      <path d="M62 205 C62 195 70 190 80 189 C76 168 76 146 90 137 C104 129 122 138 138 151 L160 168 C168 175 166 188 156 189 C142 190 130 184 122 180 C122 190 126 200 122 205 Z" fill={JUBAH} />
      {lipat('M80 189 C90 193 102 194 112 193')}
      {lipat('M122 180 C118 176 114 170 112 164')}
      {lengan('M148 172 L139 188 L148 196')}
      <path d="M148 205 C146 199 151 195 158 197 L170 201 Q173 205 168 205 Z" fill={KULIT} />
    </>
  ),
  duduk: <DudukSisi />,
  tahiyat: <DudukSisi jari />,
  salam: (
    <>
      <path d="M104 108 C92 110 87 118 86 128 L82 170 C62 176 52 188 56 200 C58 206 66 206 74 206 H166 C174 206 182 206 184 200 C188 188 178 176 158 170 L154 128 C153 118 148 110 136 108 C130 114 110 114 104 108 Z" fill={JUBAH} />
      {lipat('M82 171 C96 178 112 186 120 196')}
      {lipat('M158 171 C144 178 128 186 120 196')}
      {lipat('M120 114 V136')}
      {/* Kepala menoleh ke kanan (kiri pandangan kita) */}
      <g transform="translate(240 0) scale(-1 1)">
        <KepalaSisi x={121} y={91} />
      </g>
      {lengan('M93 126 L82 154 L86 174')}
      {lengan('M147 126 L158 154 L154 174')}
      <ellipse cx={87} cy={185} rx={7} ry={8} fill={KULIT} />
      <ellipse cx={153} cy={185} rx={7} ry={8} fill={KULIT} />
      <path d="M92 60 C80 66 74 76 74 88 M67 80 L74 90 L82 81" fill="none" stroke="#c9a13b" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export const GambarSolat: React.FC<{ pose: Pose; label?: string; latar?: boolean; className?: string }> = ({
  pose,
  label,
  latar = false,
  className,
}) => (
  <svg viewBox={latar ? '0 0 240 240' : '34 22 172 190'} className={className} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
    {latar && (
      <>
        {/* Mihrab */}
        <path d="M34 206 V104 C34 62 74 42 120 12 C166 42 206 62 206 104 V206 Z" fill="#0f5a3f" />
        <path d="M44 206 V107 C44 70 80 51 120 25 C160 51 196 70 196 107 V206 Z" fill="none" stroke="#c9a13b" strokeOpacity={0.45} strokeWidth={1.5} />
        {/* Sejadah */}
        <path d="M32 202 H208 L224 220 H16 Z" fill="#8f2f35" />
        <path d="M41 206 H199 L207 215 H33 Z" fill="none" stroke="#e3c06a" strokeWidth={1.5} />
      </>
    )}
    {POSE[pose]}
  </svg>
);
