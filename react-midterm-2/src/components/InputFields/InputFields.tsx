import React from 'react'
import "./InputFields.css"

type Errors = {
    name?: string;
    number?: string;
    month?: string;
    year?: string;
    cvc?: string;
};

type InputFieldsProps = {
    setName: (val: string) => void
    setNumber: (val: string) => void
    setMonth: (val: string) => void
    setYear: (val: string) => void
    setCvc: (val: string) => void
    name: string
    number: string
    month: string
    year: string
    cvc: string
    handleConfirm: () => void;
    errors: Errors;
};

const InputFields = ({ setName, setNumber, setMonth, setYear, setCvc, name, number, month, year, cvc, errors, handleConfirm }: InputFieldsProps) => {
    const handleNameChange = (e) => {
        let val = e.target.value.replace(/[^A-Za-z\s]/g, '');
        val = val.substring(0, 30);
        setName(val);
    };

    const handleNumberChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 16);
        val = val.match(/.{1,4}/g)?.join(' ') || '';
        setNumber(val);
    };

    const handleMonthChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 2);
        setMonth(val);
    }

    const handleYearChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 2);
        setYear(val);
    }

    const handleCvcChange = (e) => {
        let val = e.target.value.replace(/\D/g, '');
        val = val.substring(0, 3);
        setCvc(val);
    }

    return (
        <div className='form'>
            <h3>CARDHOLDER NAME</h3>
            <input className='name_input' type="text" placeholder="e.g. Jane Appleseed" value={name} onChange={handleNameChange} />
            {errors.name && <small className="error_message">{errors.name}</small>}
            <h3>CARD NUMBER</h3>
            <input type="text" placeholder='e.g. 1234 5678 9123 0000' value={number} onChange={handleNumberChange} />
            {errors.number && <small className="error_message">{errors.number}</small>}
            <div className='date_cvc'>
                <div>
                    <h3>EXP. DATE (MM/YY)</h3>
                    <div className='date'>
                        <div>
                            <input type="text" placeholder="MM" value={month} onChange={handleMonthChange} />
                            {errors.month && <small className="error_message">{errors.month}</small>}
                        </div>
                        <div>
                            <input type="text" placeholder="YY" value={year} onChange={handleYearChange} />
                            {errors.year && <small className="error_message">{errors.year}</small>}
                        </div>
                    </div>
                </div>
                <div className='cvc'>
                    <h3>CVC</h3>
                    <input type="text" placeholder="e.g. 123" value={cvc} onChange={handleCvcChange} />
                    {errors.cvc && <small className="error_message">{errors.cvc}</small>}
                </div>
            </div>
            <button className='confirm_btn' onClick={handleConfirm}>Confirm</button>
        </div >
    )
}

export default InputFields