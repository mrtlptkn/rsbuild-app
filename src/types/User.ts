// https://jsonplaceholder.typicode.com/users cevabında kullandığımız alanlar
export type User = {
	id: number;
	name: string;
	username: string;
	email: string;
	phone: string;
	website: string;
	address: {
		city: string;
	};
	company: {
		name: string;
	};
};
