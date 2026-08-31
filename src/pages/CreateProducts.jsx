import { useState } from "react";

export default function CreateProducts() {
    const [name, setName] = useState("")
    const [price, setPrice] = useState(0)
    const [stock, setStock] = useState(0)

    async function postProduct(event) {
        event.preventDefault();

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

        if (response.ok) {
            alert(`En ny product har skapats!\n\nId - ${result.id}\n Name - ${result.name}\n Price - ${result.price}\n Stock - ${result.stock}`)
        }

        console.log(response)
        console.log(result)
    }

    return <main id="create-products-page">

        <h1>Create a new product</h1>

        <form onSubmit={postProduct} class="form">
            <label>Name:
                <input type="text"
                    placeholder="Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required />
            </label>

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
    </main>
}
