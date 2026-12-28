import axios from 'axios';
import { useEffect, useMemo, useState } from 'react';
import type { User } from '../types/User';
import MyButton from '../ui/button/MyButton';
import { MemoUserGrid } from '../ui/user/UserGrid';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

function UserPage() {
	const [users, setUsers] = useState<User[]>([]);
	const [search, setSearch] = useState<string>('');
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	// UserGrid yeniden render aldırmayan bir state tanımı yapalım
	const [random, setRandom] = useState<number>(0);

	// Boş bağımlılık dizisi: veriler component ilk açıldığında çekilir.
	useEffect(() => {
		const controller = new AbortController();

		axios
			.get<User[]>(USERS_URL, { signal: controller.signal })
			.then((response) => {
				setUsers(response.data);
				setLoading(false);
			})
			.catch((err: unknown) => {
				// component ekrandan kalktığı için iptal edilen istek hata sayılmaz
				if (axios.isCancel(err)) return;
				setError('Kullanıcılar yüklenemedi.');
				setLoading(false);
			});

		return () => controller.abort();
	}, []); // useEffect [] empty dependcy olarak çalışması -> bu component doma mount edildiği an 1 kere çalış. Component domda olduğu sürece başka api isteği atılmaz. [search] her input değişimden apiden veri çekerdi.

	// Filtrelenmiş liste ayrı bir state değil; users veya search değişince
	// component tekrar render olur ve liste yeniden hesaplanır.
	const term = search.trim().toLowerCase();

	// render işlemi sonrası objectler diziler referans type olduğu, her yeni renderda yepyeni bir referansa sahip olur. Bu tarz değerlerin value değişmese dahi eğer memoize etmezsek, react componentin için geçen props değerlerini değişti sayar ve componenti rendera zorlar. Buda gereksiz bir render maliyeti oluştur.
	const filteredUsers = useMemo(
		() =>
			users.filter((user) =>
				[user.name, user.username, user.email].some((value) =>
					value.toLowerCase().includes(term),
				),
			),
		[users, term], // users ve term değişene kadar filteredUsers nesnesini cache.
	);

	// const onItemDelete = useCallback(() => {}, [users, term]);

	// normalde React 19 da otomatik memo için reactCompiler: true yapar ama bizim case de bunu false çektik ve manuel olarak yönettik.

	console.log('UserPage Render');

	return (
		<section className="mx-auto w-full max-w-5xl p-4 text-center">
			<h2 className="mb-4 text-2xl font-bold">Kullanıcılar</h2>
			<input
				type="search"
				value={search}
				onChange={(e) => setSearch(e.target.value)}
				placeholder="İsim, kullanıcı adı veya e-posta ara..."
				aria-label="Kullanıcı ara"
				className="mb-6 w-full max-w-md rounded-md border border-white/20 bg-white/5 px-3 py-2"
			/>
			{loading ? (
				<p>Yükleniyor...</p>
			) : error ? (
				<p role="alert" className="text-red-400">
					{error}
				</p>
			) : (
				<>
					<MyButton
						type="button"
						text="Random"
						onClick={() => setRandom(Math.random() * 100)}
					/>
					<p>Random: {random}</p>
					<hr />
					<MemoUserGrid users={filteredUsers} />
				</>
			)}
		</section>
	);
}

export default UserPage;
