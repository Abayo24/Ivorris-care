'use client';

import dynamic from 'next/dynamic';
import { useRef, useState, type ReactNode } from 'react';

import { WhatsAppGlyph } from '@/components/layout/WhatsAppFloat';
import { RobotAvatar } from './RobotAvatar';
import { whatsappLink } from '@/content/site';

// The chat window's code only downloads when someone opens it.
const AssistantPanel = dynamic(() => import('./AssistantPanel').then((m) => m.AssistantPanel), {
	ssr: false,
});

const itemClass =
	'group relative grid h-11 w-11 place-items-center rounded-full transition-colors duration-200 focus-visible:outline-offset-2';

/** Label that appears beside a dock button on hover or keyboard focus. */
function Tip({ children }: { children: ReactNode }) {
	return (
		<span
			className='pointer-events-none absolute top-1/2 right-full mr-3 -translate-y-1/2 rounded-md bg-ink px-2.5 py-1 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100'
			aria-hidden='true'
		>
			{children}
		</span>
	);
}

/**
 * Floating dock, bottom-right on every page: ask the assistant (which can also
 * speak and listen, switched on inside its window) and chat on WhatsApp.
 */
export function AssistantLauncher() {
	const [open, setOpen] = useState(false);
	const [loaded, setLoaded] = useState(false);
	const chatRef = useRef<HTMLButtonElement>(null);

	const openChat = () => {
		setLoaded(true);
		setOpen(true);
	};

	const close = () => {
		setOpen(false);
		// Return focus to the button that opened the assistant.
		requestAnimationFrame(() => chatRef.current?.focus());
	};

	return (
		<>
			{!open && (
				<nav
					aria-label='Quick help'
					className='fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-center gap-1 rounded-full border border-line bg-white/95 p-1.5 shadow-[0_10px_30px_-12px_rgba(35,37,31,0.35)] backdrop-blur sm:right-5 sm:bottom-5'
				>
					<button
						ref={chatRef}
						type='button'
						onClick={openChat}
						aria-haspopup='dialog'
						className={`${itemClass} transition-transform hover:scale-105`}
					>
						<RobotAvatar className='h-11 w-11' />
						<span className='sr-only'>Ask Ivorris — instant answers</span>
						<Tip>Ask Ivorris</Tip>
					</button>
					<a
						href={whatsappLink()}
						target='_blank'
						rel='noopener noreferrer'
						className={`${itemClass} text-whatsapp hover:bg-cream`}
					>
						<WhatsAppGlyph className='h-[22px] w-[22px]' />
						<span className='sr-only'>Chat with Ivorris on WhatsApp (opens in a new tab)</span>
						<Tip>Chat on WhatsApp</Tip>
					</a>
				</nav>
			)}
			{loaded && open && <AssistantPanel onClose={close} />}
		</>
	);
}
