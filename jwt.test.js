import { signToken,verifyToken } from "./jwt.js";
describe('Test for pure functions',()=>{

    const secretMock='****';
    const payloadMock = {
        login: 'test'
    };
    describe('Test for signToken',()=>{
        test('valid format of output',()=>{
        const token = signToken(payloadMock,secretMock,{ expiresIn: '15m' });
        expect(typeof(token)).toEqual('string');
        expect(token.split('.').length).toEqual(3);
    }); 
    });
    describe('Test for verifyToken',()=>{
        it('token will be still valid after 5 minute',()=>{
            const now = Math.floor(Date.now()/1000);
            const token = signToken(payloadMock,secretMock,{ expiresIn: '15m' });
            const after_5minute = now + 298;
            const decodedToken = verifyToken(token,secretMock,after_5minute);
            expect(decodedToken.login).toEqual('test');
        });
        it('token will not be valid after more than 15 minutes',()=>{
            const now = Math.floor(Date.now()/1000);
            const token = signToken(payloadMock,secretMock,{ expiresIn: '15m' });
            const after_15minute = now + 902;
            
            expect(() => verifyToken(token,secretMock,after_15minute)).toThrow('jwt expired');
        });
        test('token will not be valid with another secret',()=>{
            const nowInSecondsMock = Math.floor(Date.now()/1000);
            const token = signToken(payloadMock,secretMock,{ expiresIn: '15m' });
            expect(()=>verifyToken(token,secretMock+"A",nowInSecondsMock)).toThrow('invalid signature');
        });
    });
});