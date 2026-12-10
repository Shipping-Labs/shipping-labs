import { redirect } from 'react-router';

/** Earlier portfolio route — prompt canonical is /case-studies. */
export function loader() {
	return redirect('/case-studies');
}

export default function PortfolioRedirect() {
	return null;
}
