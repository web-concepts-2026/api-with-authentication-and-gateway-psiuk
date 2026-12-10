import jwt from "jsonwebtoken"
export function signToken(payload,secret,expiresIn={ expiresIn: "15m" }){
    return jwt.sign(payload,secret,expiresIn);
}
export function verifyToken(token,secret,nowInSeconds){
    return jwt.verify(token,secret,{clockTimestamp: nowInSeconds});
}