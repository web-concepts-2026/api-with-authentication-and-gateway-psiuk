import { signToken } from "./jwt.js";
export function authHandler(request, reply) {
    const { login, password } = request.body;
    if(login !== process.env.LOGIN || password !== process.env.PASSWORD) {
        reply.status(401);
        return { error: 'Invalid login or password' };
    }
    const token = signToken({ login }, process.env.JWT_SECRET, { expiresIn: '15m' });
    reply.status(200);
    return { token };
}