import { useState } from "react";
import Products from "../tools/Products.js";

export default function CreateProductsForm({ setProducts }) {
    const productsAPI = new Products()
    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [stock, setStock] = useState(0)

    async function postProduct(event) {
        event.preventDefault();
        console.log("Skapar ny produkt!")
        console.log(`Name - ${name}, Price - ${price}, Stock - ${stock}`)

        const { response, result } = await productsAPI.post(name, price, stock)

        if (response.ok) {
            setProducts(previousProducts => [...previousProducts, result])
        }

        console.log(response)
        console.log(result)
    }

    return <>
        <form onSubmit={postProduct}>
            <input type="text"
                placeholder="Name"
                value={name}
                onChange={e => setName(e.target.value)}
                required />

            <input type="number"
                placeholder="Price"
                value={price}
                onChange={e => setPrice(Number(e.target.value))}
                required />

            <input type="number"
                placeholder="Stock"
                value={stock}
                onChange={e => setStock(Number(e.target.value))}
                required />

            <button type="submit">Post product</button>
        </form>
    </>
}
