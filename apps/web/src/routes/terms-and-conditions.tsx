import { redirect } from 'react-router';

/** Prompt URL alias — canonical page is /terms. */
export function loader() {
	return redirect('/terms');
}

export default function TermsAlias() {
	return null;
}
