import { useEffect, useMemo, useState } from 'react';
import styles from './field.module.css';

export const Field = ({
	value,
	setValue,
	setIsValid,
	validator,
	forceValidation = () => false,
	dependencies = [],
	...props
}) => {
	const [error, setError] = useState(null);
	const [isDirty, setIsDirty] = useState();

	const validateField = (currentValue, shouldValidate) => {
		let error = null;
		let isValid = false;

		if (shouldValidate) {
			error = validator(currentValue);
			isValid = error === null;
		}

		setError(error);
		setIsValid(isValid);
	};

	const normalizeDependencies = useMemo(() => {
		if (Array.isArray(dependencies))
			return dependencies;
		if (dependencies && typeof dependencies === 'object') {
			return Object.values(dependencies);
		}
		return [];
	}, [dependencies])

	useEffect(() => {
		validateField(value, isDirty);
		// eslint-disable-next-line react-hooks/exhaustive-deps	
	}, [value, isDirty, ...normalizeDependencies]);

	const onChange = ({ target }) => {
		setIsDirty(true);
		setValue(target.value);

		let isForceValidated = forceValidation(target.value);
		validateField(target.value, isDirty || isForceValidated);
	};

	const onBlur = () => validateField(value, true);

	return (
		<div>
			<input onChange={onChange} onBlur={onBlur} {...props} />
			{error && <span className={styles.errorMessage}>{error}</span>}
		</div>
	);
};
