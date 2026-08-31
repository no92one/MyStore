import { useEffect, useState } from "react";
import { useParams } from "react-router";

export default function Product() {
    const { product_id } = useParams();
    const [product, setProduct] = useState(null)

    async function getProductInfo() {
        const response = await fetch(`/api/products/${product_id}`)
        const result = await response.json()

        if (response.ok) {
            setProduct(result)
        } else {
            console.log("Produkten med det id'et finns inte!")
        }
    }

    useEffect(() => {
        getProductInfo()
    }, [])

    return <main id="product-page">
        {
            !product ?
                <h1>Produkten hittades inte!</h1>
                :
                <>
                    <h1>{product.name}</h1>
                    <p>Price: {product.price} kr</p>
                    <p>Stock: {product.stock}</p>
                </>
        }
    </main>
}

