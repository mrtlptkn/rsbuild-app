import { memo, useMemo, useState, type ComponentType } from 'react';
import type { User } from '../../types/User';
import type { UserGridProps } from './UserGrid';

// HOC'un döndürdüğü component, grid props'larına ek olarak bu props'ları da alır.
export type UserGridWithSearchProps = UserGridProps & {
	placeholder?: string; // normal prop: component'e veri geçer.
	onSearchResult?: (users: User[]) => void; // action prop: component'ten parent'a veri döner.
};

// Component'e bağlı olmayan saf fonksiyon. Hem useMemo hem onChange aynı filtreyi kullanır.
function filterUsers(users: User[], search: string) {
	const term = search.trim().toLowerCase();

	return users.filter((user) =>
		[user.name, user.username, user.email].some((value) =>
			value.toLowerCase().includes(term),
		),
	);
}

// HOC (Higher Order Component): parametre olarak component alır, yeni özellikler eklenmiş bir component döner.
// Burada verilen grid componentine arama özelliği ekliyoruz.
export function userGridWithSearch(Grid: ComponentType<UserGridProps>) {
	// memo component fonksiyonunun dışında tanımlanır. İçeride tanımlansaydı her renderda yeni bir component tipi oluşur, grid unmount/mount olurdu.
	const MemoGrid = memo(Grid);

	function UserGridWithSearch({
		users,
		placeholder = 'İsim, kullanıcı adı veya e-posta ara...',
		onSearchResult,
	}: UserGridWithSearchProps) {
		const [search, setSearch] = useState<string>('');

		// Filtrelenmiş liste ayrı bir state değil; users veya search değişince
		// component tekrar render olur ve liste yeniden hesaplanır.
		const term = search.trim().toLowerCase();

		// Diziler referans tip olduğu için memoize etmezsek her renderda yeni bir referans oluşur ve MemoGrid gereksiz yere tekrar render olur.
		const filteredUsers = useMemo(
			() => filterUsers(users, term),
			[users, term], // users ve term değişene kadar filteredUsers nesnesini cache.
		);

		// Burada useCallback gerekmez: handler native <input>'a veriliyor, memo'lu bir component'e değil.
		function handleSearchChange(value: string) {
			setSearch(value);
			// setSearch hemen state'i değiştirmez, bu yüzden sonucu yeni value ile hesaplıyoruz.
			onSearchResult?.(filterUsers(users, value));
		}

		console.log('UserGridWithSearch Render');

		return (
			<>
				<input
					type="search"
					value={search}
					onChange={(e) => handleSearchChange(e.target.value)}
					placeholder={placeholder}
					aria-label="Kullanıcı ara"
					className="mb-6 w-full max-w-md rounded-md border border-white/20 bg-white/5 px-3 py-2"
				/>
				<MemoGrid users={filteredUsers} />
			</>
		);
	}

	// Dıştaki memo: props referansları (users, placeholder, onSearchResult) değişmediği sürece parent render olsa da bu component tekrar render olmaz.
	return memo(UserGridWithSearch);
}
