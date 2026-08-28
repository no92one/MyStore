export default class Products {

    async getAll() {
        const response = await fetch("/api/products")
        const result = await response.json()

        return {response, result}
    }

    async post(name, price, stock) {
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

        return { response, result }
    }
}