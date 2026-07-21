import { useState } from 'react';

interface Props {
    name: string;
    quantity?: number; // Propiedad opcional

};



import './ItemCounter.css';


export const ItemCounter = ({ name, quantity}: Props) => {

const  [count, setCount] = useState(10);





const handleAdd = () => {
    setCount(count + 1);
}
const handleSubtract = () => {
    if (count === 1) return;
    setCount(count - 1);
};

  return (
    <section 

    className="item-row"
    
    // style={{ display: "flex", 
    //     gap: 10, 
    //     alignItems: "center", 
    //     marginTop: 10 
    // }}
    
    > 

    <span
    className="item-text"
    
    style={{ 
        color: count === 1 ? "red" : "black"


    }}>
        {name}
    </span>
        
        <button 
onClick={handleAdd}
        >+1</button>
    <span>{count}</span>
    <button onClick={handleSubtract}>-1</button>

    </section>
  );
};