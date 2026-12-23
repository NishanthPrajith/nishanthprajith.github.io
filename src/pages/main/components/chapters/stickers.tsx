// Stickers of what I follow: the official F1, Barcelona, Arsenal, Fujifilm and TypeScript logos (public/stickers).
// [kind, left, top, width, rotation], placed around the headline. On narrow screens only the first three stay.
const PLACEMENT: [string, string, string, string, number][] = [
  ['f1', '21%', '27%', 'clamp(64px, 7.2vw, 112px)', -7],
  ['barca', '70%', '22%', 'clamp(56px, 6.4vw, 100.8px)', 8],
  ['arsenal', '68%', '58%', 'clamp(56px, 6.4vw, 100.8px)', -6],
  ['fujifilm', '17%', '60%', 'clamp(88px, 9.6vw, 152px)', 5],
  ['coding', '36%', '15%', 'clamp(38.4px, 4vw, 64px)', 7],
];

export default function Stickers() {
  return (
    <>
      {PLACEMENT.map(([kind, left, top, width, rot], i) => (
        <span
          key={kind}
          className="sticker"
          data-testid="sticker"
          aria-hidden="true"
          style={{
            left,
            top,
            width,
            animationDelay: `${1.5 + i * 0.13}s`,
            ['--rot' as string]: `${rot}deg`,
          }}
        >
          <img src={`/stickers/${kind}.svg`} alt="" draggable={false} />
        </span>
      ))}
    </>
  );
}
