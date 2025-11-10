import React from 'react'
import "./Cards.css"

type FrontProps = {
    number: string
    name: string
    month: string
    year: string
};

export const Front = ({ number, name, month, year }: FrontProps) => {
    return (
        <div className='front'>
            <div className='circles'>
                <div className='circle1'></div>
                <div className='circle2'></div>
            </div>
            <h1>{number}</h1>
            <div className='name_date'>
                <p>{name}</p>
                <div className='date_div'>
                    <p>{month} /</p>
                    <p>{year}</p>
                </div>
            </div>
        </div>
    )
}

type BackProps = {
    cvc: string
};

export const Back = ({ cvc }: BackProps) => {
    return (
        <div className='back'>
            <div className='cvc_top'></div>
            <div className='cvc_div'>
                <h4>{cvc}</h4>
            </div>
            <img src="back_side.svg" alt="Back side" />
        </div>
    )
}