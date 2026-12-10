import jwt from "jsonwebtoken"
export function signToken(payload,secret,expiresIn="15m"){
    return jwt.sign(payload,secret,expiresIn);
}
export function verifyToken(token,secret,currentMoment = Math.floor(Date.now()/1000)){
    return jwt.verify(token,secret,{clockTimestamp: currentMoment});
}