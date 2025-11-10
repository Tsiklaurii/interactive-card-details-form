import React from 'react'
import "./Submitted.css"

type SubmittedProps = {
    handleSubmit: () => void;
};

const Submitted = ({ handleSubmit }: SubmittedProps) => {
    return (
        <div className='success'>
            <div className='success_logo'>
                <img src="success.svg" alt="success" />
            </div>
            <h3>THANK YOU!</h3>
            <h5>We’ve added your card details</h5>
            <button className='success_btn' onClick={handleSubmit}>Continue</button>
        </div>
    )
}

export default Submitted