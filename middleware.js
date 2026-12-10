import { verifyToken } from "./jwt.js";
export async function validateJwt(request, reply) {
    const authHeader = request.headers.authorization;
    if (!authHeader) {
        reply.status(401);
        reply.send({ error: 'Authorization header missing' });
        return;
    }
    const parts = authHeader.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') {
        reply.status(401);
        reply.send({ error: 'Invalid authorization scheme. Expected Bearer ' });
        return;
    }
    const token = parts[1];
    try{
        const payload = verifyToken(token,process.env.JWT_SECRET,Math.floor(Date.now()/1000));
        request.user = payload;
    }
    catch(err){
        reply.status(401);
        reply.send({ error: 'Invalid or expired token' });
        return;
    }
}