import React from 'react';
import Link from 'next/link';
import {ExternalLinkIcon} from 'lucide-react';

export default function Header() {
	return (
		<nav className="right-0 flex justify-center gap-8">
			<Link
				className="text-lg font-medium text-slate-800 transition duration-100 ease-in-out hover:text-slate-950"
				href="/"
			>
				Home
			</Link>
			<Link
				className="text-lg font-medium text-slate-800 transition duration-100 ease-in-out hover:text-slate-950"
				// href="/projects" - TODO: make it into own page
				href="https://github.com/knutkirkhorn"
				rel="noopener noreferrer"
				target="_blank"
			>
				<span className="flec-col flex items-center gap-2">
					Projects
					<ExternalLinkIcon className="h-4 w-4" />
				</span>
			</Link>
			<Link
				className="text-lg font-medium text-slate-800 transition duration-100 ease-in-out hover:text-slate-950"
				href="/contact"
			>
				Contact
			</Link>
		</nav>
	);
}
