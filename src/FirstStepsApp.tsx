import { ItemCounter } from "./shopping-cart/ItemCounter";

interface ItemInCart {
    productName: string;
    quantity: number;
}

const itemsInCart: ItemInCart[] = [
    { productName: "Nintendo Switch", quantity: 1 },
    { productName: "PlayStation 5", quantity: 120 },
    { productName: "Xbox Series X", quantity: 3 },
];






export function FirstStepsApp() {
    return (
        <>

        <h1>Carrito de compras </h1>
          
           {
            itemsInCart.map(({productName, quantity}) => (
         <ItemCounter name={productName} quantity={quantity} key={productName} />            ))
           }


        {/* <ItemCounter name= "Nintendo Switch"quantity={10} /> 
        <ItemCounter name= "PlayStation 5"quantity={1} /> 
        <ItemCounter name= "Xbox Series X" quantity={5} />  */}

        </>

    );
}