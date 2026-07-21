import type { CSSProperties } from "react";



const firstname = "Juan";
const lastname = "Diego";

const address = {
    zipcode: 12345,
    city: "Bogotá",
    country: "Colombia"
}

const MyStyles: CSSProperties  = { backgroundColor: "blue",
                color: "white",
                padding: "10px",
                borderRadius: 10,
                marginTop: "100px",


}

const favoriteGames = ["The Witcher 3", "GTA V", "Red Dead Redemption 2", "Cyberpunk 2077"];
const isActive = false;
export function MyAwesomeApp() {
    return (
        <>
        <h3>{firstname}</h3>
        <h3>{lastname}
            <p>{favoriteGames.join(", ")}</p>
            <h1>{isActive ? 'activo' : 'inactivo'}</h1>
            <p style={MyStyles}
            >{JSON.stringify(address)}</p>
            
    
        
        </h3>
        </>
    );
}

/* toString () convierte un objeto o tipo de dato en representacion 
como cadena de texto, en este caso el objeto address se convierte en un string para poder ser mostrado en el navegador
pero cuando lo usamos en el address nos saldra algo parecido como [objerct, object] */