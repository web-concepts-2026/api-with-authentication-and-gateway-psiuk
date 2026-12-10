import { getProductsHandler } from "./controller.js";

describe('Controller testing with fetch',()=>{
    let Fetch = globalThis.fetch;
    const ApiURL = process.env.API_URL;
    beforeEach(()=>{
        process.env.API_URL='https://sometest';
        Fetch=globalThis.fetch;
        globalThis.fetch=jest.fn();
    });
    afterEach(()=>{
        process.env.API_URL=ApiURL;
        globalThis.fetch = Fetch;
        jest.clearAllMocks();
    });
    test('reply status 200 and returned data when response.ok ', async ()=>{
        const dataMock =[];
        globalThis.fetch.mockResolvedValueOnce({
            ok: true,
            json: ()=> dataMock
        });
        const requestMock = {query: {page:1}};
        const replyMock = {status:jest.fn()};
        const result = await getProductsHandler(requestMock,replyMock);
        expect(globalThis.fetch).toHaveBeenCalledTimes(1);
        expect(replyMock.status).toHaveBeenCalledWith(200);
        expect(result).toEqual(dataMock);
    });
    it('reply status 502 and error when not response.ok ', async ()=>{
        globalThis.fetch.mockResolvedValueOnce({
            ok: false
        });
        const requestMock = {query: {page:1}};
        const replyMock = {status:jest.fn()};
        await expect(()=> getProductsHandler(requestMock,replyMock)).rejects.toThrow('Failed to fetch');
        expect(replyMock.status).toHaveBeenCalledWith(502);
    });
    it('reply status 502 and error when failed fetch ', async ()=>{
        globalThis.fetch.mockRejectedValueOnce(new Error());
        const requestMock = {query: {page:1}};
        const replyMock = {status:jest.fn()};
        await expect(()=> getProductsHandler(requestMock,replyMock)).rejects.toThrow('Failed to reach');
        expect(replyMock.status).toHaveBeenCalledWith(502);
    });


});