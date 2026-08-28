import { useEffect, useState } from "react"

export default function ProductsList() {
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
        {
            products.map(p => {
                return <div key={p.id}>
                    <h3>{p.name}</h3>
                </div>
            })
        }
    </>
}
