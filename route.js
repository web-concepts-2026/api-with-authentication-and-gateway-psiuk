import {getProductsHandler} from './controller.js';
import {validateJwt} from './middleware.js';
export async function apiRoutes(fastify){
    fastify.addHook('onRequest', validateJwt);
    fastify.get('/products', getProductsHandler);
}