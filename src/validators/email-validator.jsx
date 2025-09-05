export const EmailValidator = (email) => {
	let error = null;
	const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9-]+.+.[A-Z]{2,4}$/i;
	if (!emailRegex.test(email)) {
		error = 'Неверный логин';
	}
	return error;
};
