import React, { useState } from 'react'
import "./Content.css"
import { Back, Front } from '../Cards/Cards'
import InputFields from '../InputFields/InputFields';
import Submitted from '../Submitted/Submitted';

type Errors = {
    name?: string;
    number?: string;
    month?: string;
    year?: string;
    cvc?: string;
};

const Content = () => {
    const [name, setName] = useState<string>("");
    const [number, setNumber] = useState<string>("");
    const [month, setMonth] = useState<string>("");
    const [year, setYear] = useState<string>("");
    const [cvc, setCvc] = useState<string>("");

    const defaultInfo = {
        name: "JANE APPLESEED",
        number: "0000 0000 0000 0000",
        month: "00",
        year: "00",
        cvc: "000"
    };

    const [cardInfo, setCardInfo] = useState(defaultInfo);
    const [errors, setErrors] = useState<Errors>({});
    const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

    const regexValidators = {
        name: /^[A-Za-z\s]+$/,
        number: /^\d{4}\s\d{4}\s\d{4}\s\d{4}$/,
        month: /^(0[1-9]|1[0-2])$/,
        year: /^\d{2}$/,
        cvc: /^\d{3}$/,
    };

    const handleConfirm = () => {
        const newErrors: Errors = {};

        if (!name.trim()) newErrors.name = "Enter your name";
        else if (!regexValidators.name.test(name))
            newErrors.name = "Name must contain only letters and spaces";

        if (!number.trim()) newErrors.number = "Enter card number";
        else if (!regexValidators.number.test(number))
            newErrors.number = "Card number must be 16 digits in 4-4-4-4 format";

        if (!month.trim()) newErrors.month = "Enter month";
        else if (!regexValidators.month.test(month))
            newErrors.month = "Month must be 01-12";

        if (!year.trim()) newErrors.year = "Enter year";
        else if (!regexValidators.year.test(year))
            newErrors.year = "Year must be 2 digits";

        if (!cvc.trim()) newErrors.cvc = "Enter CVC";
        else if (!regexValidators.cvc.test(cvc))
            newErrors.cvc = "CVC must be 3 digits";

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            localStorage.setItem("info", JSON.stringify({
                name: name,
                number: number,
                month: month,
                year: year,
                cvc: cvc,
            }));
            setIsSubmitted(true);
        }
    };

    const handleSubmit = () => {
        localStorage.removeItem("info");

        setName("");
        setNumber("");
        setMonth("");
        setYear("");
        setCvc("");

        setCardInfo(defaultInfo);
        setIsSubmitted(false);
    }

    return (
        <div className='content'>
            <div className='left'>
                <div className='cards'>
                    <Front
                        number={number || cardInfo.number}
                        name={name || cardInfo.name}
                        month={month || cardInfo.month}
                        year={year || cardInfo.year}
                    />

                    <Back
                        cvc={cvc || cardInfo.cvc}
                    />
                </div>
            </div>

            <div className='right'>
                {!isSubmitted ? (
                    <InputFields name={name} number={number} month={month} year={year} cvc={cvc} errors={errors} setName={setName} setNumber={setNumber} setMonth={setMonth} setYear={setYear} setCvc={setCvc} handleConfirm={handleConfirm} />
                ) : (
                    <Submitted handleSubmit={handleSubmit} />
                )}
            </div>
        </div>
    )
}

export default Content