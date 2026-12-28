// 2. versiyonda ise
// <SecondButton>Button 1</SecondButton>

import type React from 'react';

type SecondButtonProps = {
	type?: 'submit' | 'reset' | 'button'; // reset veya submit
	text: string; // button içindeki yazı
	style?: React.CSSProperties; // componente stil geçişi için opsiyonel değer,
	onClick(): void;
	children: React.ReactNode; // açılış kapanış tag varsa children propsundan gelir.
};

function SecondButton({
	text,
	style,
	onClick,
	children,
	type = 'button',
}: SecondButtonProps) {
	return (
		<>
			<button onClick={onClick} style={style} type={type}>
				{children ?? text}
			</button>
		</>
	);
}

export default SecondButton;
