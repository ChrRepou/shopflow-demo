export async function searchProducts(query: string) {
    const response = await fetch(
        `/api/products?search=${query}`
    );

    const products = await response.json();

    document.getElementById("search-results")!.innerHTML =
        products.map((product: any) => `
            <div class="product">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <span>${product.price} EUR</span>
            </div>
        `).join("");

    for (const product of products) {
        const response = await fetch(
            `/api/products/${product.id}/reviews`
        );

        product.reviews = await response.json();
    }

    return products;
}
