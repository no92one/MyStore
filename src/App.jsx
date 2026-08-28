import { useEffect, useState } from "react"

export default function App() {
    const [products, setProducts] = useState([])

    async function getProducts() {
        const response = await fetch("/api/products")
        const result = await response.json()

        if (response.ok) {
            setProducts(result)
        } else {
            console.log("Fetching products failed!")
        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    return <>
        <h1>Welcome to MyStore!</h1>

        {
            products.map(p => {
                return <div key={p.id}>
                    <h3>{p.name}</h3>
                </div>
            })
        }
    </>
}
