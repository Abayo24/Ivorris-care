/**
 * Illustrated avatar for the "Ask Ivorris" assistant: a friendly robot, so
 * visitors can tell the automatic assistant apart from a real nurse.
 * In the brand colours. Decorative.
 */
export function RobotAvatar({ speaking = false, className = '' }: { speaking?: boolean; className?: string }) {
	return (
		<span className={`relative inline-grid shrink-0 place-items-center ${className}`} aria-hidden='true'>
			{/* Soft glow while speaking (still, if reduced motion is preferred). */}
			<span className={`avatar-glow absolute inset-0 rounded-full ${speaking ? 'is-speaking' : ''}`} />
			<svg viewBox='0 0 64 64' className='relative h-full w-full'>
				<circle cx='32' cy='32' r='32' fill='var(--brand-cream)' />
				{/* Shoulders, neck and a chest light */}
				<path d='M14 64c1-9 8-14 18-14s17 5 18 14H14Z' fill='var(--brand-olive-deep)' />
				<rect x='28' y='43' width='8' height='8' rx='2' fill='var(--brand-olive-deep)' />
				<circle cx='32' cy='57' r='2.5' fill='var(--brand-yellow)' />
				{/* Antenna */}
				<path d='M32 17v-5' stroke='var(--brand-olive-deep)' strokeWidth='2.5' strokeLinecap='round' />
				<circle cx='32' cy='10' r='3.5' fill='var(--brand-yellow)' />
				{/* Ears */}
				<rect x='10' y='26' width='6' height='11' rx='3' fill='var(--brand-olive-deep)' />
				<rect x='48' y='26' width='6' height='11' rx='3' fill='var(--brand-olive-deep)' />
				{/* Head and face screen */}
				<rect x='14' y='16' width='36' height='29' rx='11' fill='var(--brand-olive)' />
				<rect x='19' y='21' width='26' height='19' rx='8' fill='#ffffff' />
				{/* Eyes and a smile */}
				<circle cx='26.5' cy='29' r='3' fill='var(--brand-olive-deep)' />
				<circle cx='37.5' cy='29' r='3' fill='var(--brand-olive-deep)' />
				<circle cx='27.5' cy='28' r='1' fill='#ffffff' />
				<circle cx='38.5' cy='28' r='1' fill='#ffffff' />
				<path d='M27.5 34.5c2.8 2.4 6.2 2.4 9 0' fill='none' stroke='var(--brand-olive-deep)' strokeWidth='1.8' strokeLinecap='round' />
			</svg>
		</span>
	);
}
