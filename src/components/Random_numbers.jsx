import { useState } from "react"

export default function ShowRandomNumber({arr}){
    const [item,setItem]=useState(arr)

    function AddNumber(){
        setItem([...item,Math.floor(Math.random()*(10-0)+0)])
    }

    return (
        <>
            <ol>
                {item.map((num, index) => (
                    <li key={index}>{num}</li>
                ))}
            </ol>

            <button onClick={AddNumber}>Add</button>
        </>
    )
}


// JSON.stringify({items}) will show [1,3,6] on UI
