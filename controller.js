export async function getProductsHandler(request, reply) {
    const queryParams = new URLSearchParams(request.query);
    const fullURL = `${process.env.API_URL}/api/products?${queryParams}`;

    let response;

    try{
        response = await fetch(fullURL);
    }
    catch(err){
        reply.status(502);
        throw new Error('Failed to reach API');
    }


    if (!response.ok) {
        reply.status(502);
        throw new Error("Failed to fetch product");
    }

    const data = await response.json();
    reply.status(200);
    return data;

}