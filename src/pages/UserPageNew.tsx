import { useCallback, useState } from 'react';
import useFetch from '../hooks/useFetch';
import type { User } from '../types/User';
import MyButton from '../ui/button/MyButton';
import { UserGrid } from '../ui/user/UserGrid';
import { userGridWithSearch } from '../ui/user/userGridWithSearch';

//const USERS_URL = 'https://jsonplaceholder.typicode.com/users';
//const BASE_URL = 'https://jsonplaceholder.typicode.com';

// High Order Level Component
// HOC component dışında bir kere çağrılır. Render içinde çağrılsaydı her renderda yeni component oluşur, arama state'i sıfırlanırdı.
const UserGridWithSearch = userGridWithSearch(UserGrid);

function UserPageNew() {
	const { data, loading, error } = useFetch<User[]>(
		import.meta.env.PUBLIC_API_BASE_URL,
		'users',
		500,
	);

	// UserGrid yeniden render aldırmayan bir state tanımı yapalım
	const [random, setRandom] = useState<number>(0);

	// Arama sonucu. null: henüz arama yapılmadı.
	const [foundUsers, setFoundUsers] = useState<User[] | null>(null);

	// Fonksiyonlar da referans tiptir: component her render olduğunda yeni bir fonksiyon oluşur.
	// useCallback fonksiyonun referansını renderlar arasında korur.
	// Olmasaydı "Random" butonuna her basışta yeni bir onSearchResult oluşur, memo(UserGridWithSearch) props değişti sanıp tekrar render olurdu.
	// Bağımlılık dizisi boş olabilir, çünkü setFoundUsers referansı React tarafından sabit tutulur.
	const handleSearchResult = useCallback((result: User[]) => {
		console.log('Arama sonucu', result);
		setFoundUsers(result);
	}, []);

	// Karşılaştırmak için: yukarıdaki tanımı yoruma alıp bunu açın, "Random" butonuna basıp konsolu izleyin.
	// const handleSearchResult = (result: User[]) => {
	// 	console.log('Arama sonucu', result);
	// 	setFoundUsers(result);
	// };

	// normalde React 19 da otomatik memo için reactCompiler: true yapar ama bizim case de bunu false çektik ve manuel olarak yönettik.

	console.log('UserPage Render');

	return (
		<section className="mx-auto w-full max-w-5xl p-4 text-center">
			<h2 className="mb-4 text-2xl font-bold">Kullanıcılar</h2>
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
					{foundUsers && (
						<p className="my-2 text-sm text-white/70">
							Bulunan ({foundUsers.length}):{' '}
							{foundUsers.map((user) => user.name).join(', ')}
						</p>
					)}
					<UserGridWithSearch
						users={data as User[]}
						placeholder="Kullanıcı ara..."
						onSearchResult={handleSearchResult}
					/>
				</>
			)}
		</section>
	);
}

export default UserPageNew;
