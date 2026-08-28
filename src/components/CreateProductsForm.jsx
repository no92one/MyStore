import { useState } from "react";

export default function CreateProductsForm() {
    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [stock, setStock] = useState(0)

    async function postProduct(event) {
        event.preventDefault();
        console.log("Skapar ny produkt!")
        console.log(`Name - ${name}, Price - ${price}, Stock - ${stock}`)

        const response = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-type": "application/json" },
            body: JSON.stringify({
                "name": name,
                "price": price,
                "stock": stock
            })
        })
        const result = await response.json()

        console.log(response)
        console.log(result)
    }

    return <>
        <form onSubmit={postProduct}>
            <input type="text"
                placeholder="Name"
                defaultValue={name}
                onChange={e => setName(e.target.value)}
                required />

            <input type="number"
                placeholder="Price"
                defaultValue={price}
                onChange={e => setPrice(Number(e.target.value))}
                required />

            <input type="number"
                placeholder="Stock"
                defaultValue={stock}
                onChange={e => setStock(Number(e.target.value))}
                required />

            <button type="submit">Post product</button>
        </form>
    </>
}
