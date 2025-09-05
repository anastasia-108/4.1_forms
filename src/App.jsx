import { useEffect, useRef, useState } from 'react';
import { Field } from './components';
import { EmailValidator, PasswordValidator } from './validators';

export const App = () => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [passwordCheck, setPasswordCheck] = useState('');

	const [isEmailValid, setIsEmailValid] = useState(false);
	const [isPasswordValid, setIsPasswordValid] = useState(false);
	const [isPasswordCheckValid, setIsPasswordCheckValid] = useState(false);

	const submitButtonRef = useRef(null);

	const onSubmit = (event) => {
		event.preventDefault();
		console.log({ email, password });
	};

	const isFormValid = isEmailValid && isPasswordValid && isPasswordCheckValid;

	useEffect(() => {
		if (isFormValid) {
			submitButtonRef.current.focus();
		}
	}, [isFormValid]);

	return (
		<form onSubmit={onSubmit}>
			<Field
				type="text"
				name="email"
				placeholder="Почта"
				value={email}
				setValue={setEmail}
				setIsValid={setIsEmailValid}
				validator={EmailValidator}
			/>
			<Field
				type="password"
				name="password"
				placeholder="Пароль"
				value={password}
				setValue={setPassword}
				setIsValid={setIsPasswordValid}
				validator={PasswordValidator}
			/>
			<Field
				type="password"
				name="passwordcheck"
				placeholder="Повтор пароля"
				value={passwordCheck}
				setValue={setPasswordCheck}
				setIsValid={setIsPasswordCheckValid}
				validator={(value) => (value !== password ? 'Неверный пароль' : null)}
				dependencies={{ password }}
				forceValidation={(value) => value.length > 0}
			/>
			<button type="submit" disabled={!isFormValid} ref={submitButtonRef}>
				Зарегистрироваться
			</button>
		</form>
	);
};
