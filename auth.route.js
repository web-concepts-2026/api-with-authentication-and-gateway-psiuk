import {authSchema} from './auth.schema.js';
import {authHandler} from './auth.controller.js';
export async function authRoutes(fastify) {
    fastify.post('/auth', { schema: authSchema }, authHandler);
}