export async function getProductsHandler(request, reply) {
    const queryParams = new URLSearchParams(request.query);
    const fullURL = `${process.env.API_URL}/api/products?${queryParams}`;

    let response;

    try{
        response = await fetch(fullURL);
    }
    catch(err){
        return reply.status(502).send({error:'Failed to reach API'});
    }


    if (!response.ok) {
        return reply.status(502).send({error:'Failed to fetch product'});
    }

    const data = await response.json();
    return reply.status(200).send(data);
}