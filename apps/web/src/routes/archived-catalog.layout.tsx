import { Outlet } from 'react-router';
import type { Route } from './+types/archived-catalog.layout';
import { guardArchivedCatalogRoute } from '@/lib/archived-catalog';

export function loader({ request }: Route.LoaderArgs) {
	guardArchivedCatalogRoute(request);
	return null;
}

export default function ArchivedCatalogLayout() {
	return <Outlet />;
}