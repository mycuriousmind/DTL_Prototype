export function ScoreRing({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = size === 'sm' ? 'h-16 w-16 text-lg' : size === 'lg' ? 'h-32 w-32 text-3xl' : 'h-24 w-24 text-2xl'
  return <div className={`score-ring grid shrink-0 place-items-center rounded-full ${sizes}`} style={{'--score':score} as React.CSSProperties} aria-label={`${score} percent compatibility`}><div className="grid h-[78%] w-[78%] place-items-center rounded-full bg-white font-bold">{score}<span className="sr-only"> percent</span></div></div>
}
