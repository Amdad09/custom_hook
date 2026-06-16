import useFormInput from '../hooks/useFormInput';

export default function Form() {
    const firstNameProps = useFormInput('Asif');
    const lastNameProps = useFormInput('Khan');

    return (
        <>
            <label>
                First name:
                <input value={firstNameProps.value} onChange={firstNameProps.onChange} />
            </label><br />
            <label>
                Last name:
                <input {...lastNameProps} />
            </label>
            <p>
                <b>
                    Good morning, {firstNameProps.value} {lastNameProps.value}.
                </b>
            </p>
        </>
    );
}
