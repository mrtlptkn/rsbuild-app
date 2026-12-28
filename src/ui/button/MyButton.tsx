import type React from 'react';

// 	<MyButton text="State Değiştir" type="button"/>

export type ButtonProps = {
	type: 'submit' | 'reset' | 'button'; // reset veya submit
	text: string; // button içindeki yazı
	style?: React.CSSProperties; // componente stil geçişi için opsiyonel değer,
	onClick(text: string): void;
};

// props componentin ilk render açamasında componente geçilmesi gereken değerler.
function MyButton(props: ButtonProps) {
	return (
		<>
			<button
				onClick={() => props.onClick('tıklandı')}
				style={props.style}
				type={props.type}
			>
				{props.text}
			</button>
		</>
	);
}

export default MyButton;
