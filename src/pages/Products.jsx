import { useState } from "react"
import ProductsList from "../components/ProductsList.jsx"
import { useLoaderData } from "react-router"

export default function Products() {
    const loaderData = useLoaderData();
    const [products, setProducts] = useState(loaderData)

    return <main id="products-page">
        <h1>Alla Produkter</h1>

        <ProductsList products={products} />
    </main>
}
