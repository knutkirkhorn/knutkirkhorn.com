import React from 'react';

export const metadata = {
	title: 'Knut Kirkhorn - Contact',
};

export default function Contact() {
	return (
		<div className="mt-32 flex flex-col items-center justify-center gap-4">
			<h1 className="text-2xl font-bold">Send a mail to:</h1>
			<a
				className="font-semibold text-blue-700 hover:underline"
				href="mailto:knutkirk@hotmail.com"
			>
				knutkirk@hotmail.com
			</a>
		</div>
	);
}
