import axios from 'axios';
import { useEffect, useState } from 'react';

// usePost form gönderiminde yapalım.

function useFetch<T>(baseUrl: string, endpoint: string, timeOutMs: number = 0) {
	const [data, setData] = useState<T | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string>('');

	useEffect(() => {
		axios
			.get(`${baseUrl}/${endpoint}`)
			.then((response) => {
				setTimeout(() => {
					setData(response.data);
					setLoading(false);
				}, timeOutMs);
			})
			.catch((error) => {
				setError(error);
				setLoading(false);
			});
	}, [baseUrl, endpoint]);

	return { data, loading, error };
}

export default useFetch;
