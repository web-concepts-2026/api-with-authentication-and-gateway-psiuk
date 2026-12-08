import jwt from 'jsonwebtoken';
export function validateJwt(rqequest, reply, done) {
    const authHeader = rqequest.headers.authorization;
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
        const payload = jwt.verify(token,process.env.JWT_SECRET);
        rqequest.user = payload;
    }
    catch(err){
        reply.status(401);
        reply.send({ error: 'Invalid or expired token' });
        return;
    }
}