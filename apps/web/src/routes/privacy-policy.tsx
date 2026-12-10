import { redirect } from 'react-router';

/** Prompt URL alias — canonical page is /privacy. */
export function loader() {
	return redirect('/privacy');
}

export default function PrivacyPolicyAlias() {
	return null;
}
