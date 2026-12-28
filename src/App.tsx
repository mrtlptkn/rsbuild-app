import { useState } from 'react';
import './App.css';
import UserPageNew from './pages/UserPageNew';
import MyButton from './ui/button/MyButton';
import SecondButton from './ui/button/SecondButton';

const App = () => {
	// state ->
	const [number, setNumber] = useState<number>(0);
	// state değişirse react return metjodunu tekrar çağırır
	// virtual doma yapısı
	// number = 10;
	// component içinde istenilen kadar yazılabilir.
	// props component render aldırmaz -> state render aldırır.

	console.log('...rendering');

	return (
		<>
			<div className="content">
				<h1>Rsbuild with React</h1>
				<p>Start building amazing things with Rsbuild.</p>
				<MyButton
					text="State Değiştir"
					type="button"
					style={{ color: 'red' }}
					onClick={(value: string) => {
						setNumber(Math.random() * 100);
						console.log('value', value);
					}}
				/>

				<SecondButton text="" onClick={() => setNumber(10)}>
					<h2>İkinci Button</h2>
				</SecondButton>
				<p>Random: {number}</p>
			</div>
			<UserPageNew />
		</>
	);
};

export default App;
