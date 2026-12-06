import React from 'react';

import {Button} from '@/components/ui/button';
import {Icons} from '@/components/icons';

function LinkButton({
	href,
	children,
	...properties
}: {
	href: string;
	children: React.ReactNode;
} & React.ComponentProps<'a'>) {
	return (
		<Button
			asChild
			variant="secondary"
			className="shadow-md hover:bg-slate-200"
		>
			<a href={href} rel="noopener noreferrer" target="_blank" {...properties}>
				{children}
			</a>
		</Button>
	);
}

export default function Home() {
	return (
		<main className="mt-32 flex flex-col items-center justify-center">
			<h1 className="text-3xl font-bold sm:text-4xl md:text-5xl">
				Knut Kirkhorn
			</h1>
			<p className="text-muted-foreground mt-8 text-lg font-medium">
				👋 Welcome to my page
			</p>
			<div className="mt-16 flex gap-4">
				<LinkButton
					href="https://github.com/knutkirkhorn"
					aria-label="GitHub profile"
				>
					<Icons.GitHub className="h-4 w-4" />
				</LinkButton>
				<LinkButton
					href="https://twitter.com/knutkirkhorn"
					aria-label="Twitter profile"
				>
					<Icons.Twitter className="h-4 w-4 fill-current" />
				</LinkButton>
				<LinkButton
					href="https://www.linkedin.com/in/knut-aasgaard-kirkhorn/"
					aria-label="LinkedIn profile"
				>
					<Icons.LinkedIn className="h-4 w-4" />
				</LinkButton>
			</div>
		</main>
	);
}
