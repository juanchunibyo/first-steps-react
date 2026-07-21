import { useState } from 'react';

interface Props {
    name: string;
    quantity?: number; // Propiedad opcional

};



export const ItemCounter = ({ name, quantity}: Props) => {

const  [count, setCount] = useState(10);





const handleAdd = () => {
    setCount(count + 1);
}
const handleSubtract = () => {
    setCount(count - 1);
}

  return (
    <section 
    
    style={{ display: "flex", 
        gap: 10, 
        alignItems: "center", 
        marginTop: 10 
    }}
    
    > 

    <span
    style={{ width: 150}}>
        {name}
    </span>
        
        <button 


        onClick = {() =>
            console.log(`click en ${name}`)



        }
        
        >+1</button>
    <span>{count}</span>
    <button>-1</button>

    </section>
  );
};