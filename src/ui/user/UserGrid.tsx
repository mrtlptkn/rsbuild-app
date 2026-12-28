import { memo } from 'react';
import type { User } from '../../types/User';

export type UserGridProps = {
	users: User[];
};

// Sadece props ile gelen listeyi ekrana basar, kendi state'i yoktur.
export function UserGrid({ users }: UserGridProps) {
	console.log('UserGrid Render');

	if (users.length === 0) {
		return <p>Sonuç bulunamadı</p>;
	}

	return (
		<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
			{users.map((user) => (
				<li
					key={user.id}
					className="rounded-lg border border-white/10 bg-white/5 p-4 text-left wrap-break-word"
				>
					<h3 className="text-lg font-semibold">{user.name}</h3>
					<div className="mb-2 text-sm text-white/50">@{user.username}</div>
					<div className="text-sm">{user.email}</div>
					<div className="text-sm">{user.phone}</div>
					<div className="text-sm">{user.website}</div>
					<div className="mt-2 text-sm text-white/70">
						{user.address.city} · {user.company.name}
					</div>
				</li>
			))}
		</ul>
	);
}

export const MemoUserGrid = memo(UserGrid);

// memo: users referansı değişmediği sürece parent render olsa da tekrar render olmaz.
