import { m } from '#lib/paraglide/messages.js';

export function questions() {
	return [
		{ id: 'moka-syria', question: m.moka_question(), answer: m.moka_answer() },
		{ id: 'screen-size', question: m.screen_question(), answer: m.screen_answer() },
		{ id: 'sourcing', question: m.sourcing_question(), answer: m.sourcing_answer() },
		{ id: 'compare-quotes', question: m.quote_question(), answer: m.quote_answer() }
	];
}
