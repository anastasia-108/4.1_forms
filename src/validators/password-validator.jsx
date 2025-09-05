export const PasswordValidator = (password) => {
	let error = null;

	if (password.length >= 8) {
		error = /^\S+$/.test(password) &&
		/^\d+/.test(password) &&
		/[a-zA-Z]+/.test(password) &&
		/\W+/.test(password)
			? null
			: 'Пароль должен содержать буквы, цифры и символы'
	} else {
		error = 'Пароль должен быть не менее 8 символов';
	}
	return error;
};
