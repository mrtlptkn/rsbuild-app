import { createRoot } from 'react-dom/client';
// import UserPage from './pages/UserPage';
import UserPageNew from './pages/UserPageNew';
import {
	createBrowserRouter,
	Link,
	Outlet,
	RouterProvider,
	useParams,
	useSearchParams,
} from 'react-router';
import UserPage from './pages/UserPage';
import { useEffect, useState } from 'react';
// import App from './App';

const Layout = () => {
	const [url, setUrl] = useState<string>('ahmet');

	useEffect(() => {
		setTimeout(() => {
			setUrl('ali');
		}, 5000);
	}, []);

	return (
		<>
			<nav>
				<Link to="/userPage">UserPage</Link>{' '}
				<Link to="/userPageNew">UserPage</Link> <a href={`test/${url}`}>Url</a>{' '}
				<a href="/test?name=ahmet">Query String</a>
			</nav>
			<main>
				{/* dinamik içerik yükleyiciye ihtiyacımız var. */}
				<Outlet />
			</main>
		</>
	);
};

export const HomePage = () => {
	return (
		<>
			<p>Anasayfa</p>
		</>
	);
};

export const Test = () => {
	const params = useParams(); // parametreyi okur
	const [searchParams] = useSearchParams();

	return (
		<>
			<p>Seçilen Paramtere {params.name}</p>
			<p>Query Params: {searchParams.get('name')}</p>
		</>
	);
};

const router = createBrowserRouter([
	{
		path: '',
		element: <Layout />,
		children: [
			{
				path: '',
				element: <HomePage />,
			},
			{
				path: 'userPage',
				element: <UserPage />,
			},
			{
				path: 'userPageNew',
				element: <UserPageNew />,
			},
			{
				path: 'test/:name',
				element: <Test />,
			},
			{
				path: 'test',
				element: <Test />,
			},
		],
	},
	{
		path: '*',
		element: <>Sayfa Bulunmadı</>,
	},
]);

const rootEl = document.getElementById('root');
if (rootEl) {
	const root = createRoot(rootEl);
	root.render(<RouterProvider router={router} />);
}
