import ProductsList from "../components/ProductsList.jsx";
import CreateProductsForm from "../components/CreateProductsForm.jsx";
import { useEffect, useState } from "react";

export default function Home() {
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

        <h2>Create new products</h2>
        <CreateProductsForm setProducts={setProducts} />

        <h2>Products</h2>
        <ProductsList products={products} />

    </>
}
