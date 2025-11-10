import React from 'react'

type userProps = {
    name: string
    age: number
    price: number
}

const Rame = ({ name, age, price }: userProps) => {
    type User = {
        name: string
        age: number
    }

    const showUser = (user: User) => {
        console.log(user.name, user.age);
    }
    const user: User = { name: "nino", age: 23 };

    return (
        <div>
            <button onClick={() => showUser(user)}>Show User</button>
            <h1>{name}</h1>
            <h1>{age}</h1>
            <h1>{price}</h1>
        </div>
    )
}
export default Rame