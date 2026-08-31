import { useState } from "react";

// setProducts tas emot som en prop från Home-komponenten.
export default function CreateProductsForm({ setProducts }) {
    // State-variabler som håller reda på värdena
    // som användaren skriver i formuläret.
    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [stock, setStock] = useState(0)

    // Funktionen körs när formuläret skickas in.
    async function postProduct(event) {
        // Ett formulär försöker normalt ladda om sidan när det skickas.
        // preventDefault() stoppar det beteendet så att React kan
        // hantera formuläret istället.
        event.preventDefault();
        console.log("Skapar ny produkt!")
        console.log(`Name - ${name}, Price - ${price}, Stock - ${stock}`)

        // Skickar en POST-request till API:t för att skapa
        // en ny produkt.
        const response = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({
                "name": name,
                "price": price,
                "stock": stock
            })
        })

        // json-server returnerar den skapade produkten,
        // inklusive det id som servern har skapat.
        const result = await response.json()

        if (response.ok) {
            // previousProducts innehåller det nuvarande värdet
            // av products-state.
            // Spread-operatorn (...) kopierar alla gamla produkter
            // till en ny array och result läggs sist.
            // Vi använder result från servern eftersom den innehåller
            // produktens nya id.
            setProducts(previousProducts => [...previousProducts, result])
        }

        console.log(response)
        console.log(result)
    }

    return <>

        {/* 
            När formuläret skickas körs funktionen postProduct.
        */}
        <form onSubmit={postProduct} className="form">
            {/*
                value={name} betyder att React-state bestämmer
                vilket värde inputfältet ska visa.
                onChange körs varje gång användaren skriver och
                uppdaterar state med det nya värdet.
            */}
            <label>Name:
                <input type="text"
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required />
            </label>

            {/*
                e.target.value från ett inputfält är normalt en string.
                Number() används därför för att omvandla värdet
                till ett number innan det sparas i state.
            */}
            <label>Price:
                <input type="number"
                    placeholder="Price"
                    value={price}
                    onChange={e => setPrice(Number(e.target.value))}
                    required />
            </label>

            <label>Stock:
                <input type="number"
                    placeholder="Stock"
                    value={stock}
                    onChange={e => setStock(Number(e.target.value))}
                    required />
            </label>

            <button type="submit">Post product</button>
        </form>
    </>
}
