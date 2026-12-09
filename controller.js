export async function getProductsHandler(request, reply) {
    const queryParams = new URLSearchParams(request.query);
    const fullURL = `${process.env.API_URL}/api/products?${queryParams}`;
    try{
        const response = await fetch(fullURL);
        if (!response.ok) {
            reply.status(502);
            return { error: 'Failed to fetch products' };
        }

        const data = await response.json();
        reply.status(200);
        return data;
    }
    catch(err){
        reply.status(502);
        return { error: 'Failed to reach API' };
    }
}