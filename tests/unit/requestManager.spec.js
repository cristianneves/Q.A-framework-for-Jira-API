const axios = require('axios');
const MockAdapter = require('axios-mock-adapter');
const RequestManager = require('../../core/requestManager');
const logger = require('../../core/logger');

jest.mock('../../core/logger', () => ({
    info: jest.fn(),
    error: jest.fn(),
}));


describe('RequestManager', () => {
    let mockAxios;
    let requestManager;

    beforeEach(() => {
        mockAxios = new MockAdapter(axios);
        requestManager = new RequestManager();
    });

    afterEach(() => {
        mockAxios.reset();
        RequestManager.instance = null; // Reset singleton instance
        jest.clearAllMocks();
    });

    test('should create a singleton instance', () => {
        const instance1 = new RequestManager();
        const instance2 = new RequestManager();
        expect(instance1).toBe(instance2);
    });

    test('should perform GET request', async () => {
        const responseData = { data: 'test' };
        mockAxios.onGet('/test').reply(200, responseData);
        const response = await requestManager.get('/test');

        expect(response.status).toBe(200);
        expect(response.data).toEqual(responseData);
        expect(logger.info).toHaveBeenCalledWith(expect.stringContaining('Request: GET /test'));
    });

    test('should perform POST request', async () => {
        const responseData = { success: true };
        mockAxios.onPost('/test').reply(201, responseData);
        const response = await requestManager.post('/test', { key: 'value' });

        expect(response.status).toBe(201);
        expect(response.data).toEqual(responseData);
        expect(logger.info).toHaveBeenCalledWith(expect.stringContaining('Request: POST /test'));
    });

    test('should perform PUT request', async () => {
        const responseData = { updated: true };
        mockAxios.onPut('/test').reply(200, responseData);
        const response = await requestManager.put('/test', { key: 'new' });

        expect(response.status).toBe(200);
        expect(response.data).toEqual(responseData);
        expect(logger.info).toHaveBeenCalledWith(expect.stringContaining('Request: PUT /test'));
    });

    test('should perform DELETE request', async () => {
        mockAxios.onDelete('/test').reply(204);
        const response = await requestManager.delete('/test');

        expect(response.status).toBe(204);
        expect(logger.info).toHaveBeenCalledWith(expect.stringContaining('Request: DELETE /test'));
    });

    test('should log response errors', async () => {
        mockAxios.onGet('/error').reply(500);
        const error = await requestManager.get('/error');
        expect(error).toBeInstanceOf(Error);
        expect(error.response?.status).toBe(500);


        expect(logger.error).toHaveBeenCalledWith(expect.stringContaining('Response error'));
    });

    test('should log network errors', async () => {
        mockAxios.onGet('/network-error').networkError();

        const error = await requestManager.get('/network-error');

        expect(error).toBeInstanceOf(Error);
        expect(error.message).toMatch(/Network Error/);
        expect(logger.error).toHaveBeenCalledWith(expect.stringContaining('Network error'));
    });


    test('should use configured baseURL and timeout', () => {
        const clientConfig = requestManager.client.defaults;
        expect(clientConfig.baseURL).toBe(require('../../core/environment').environment.base_url);
        expect(clientConfig.timeout).toBe(require('../../core/environment').configuration.timeout || 10000);
        expect(clientConfig.headers['Content-Type']).toBe('application/json');
    });

    test('should log request errors in request interceptor', () => {
        const error = new Error('Request interceptor error');
        const rejectedFn = requestManager.client.interceptors.request.handlers[0].rejected;
        return rejectedFn(error).catch(() => {
            expect(logger.error).toHaveBeenCalledWith(`Request error: ${error.message}`);
        });
    });

    test('should create a singleton using getInstance', () => {
        const instance1 = RequestManager.getInstance();
        const instance2 = RequestManager.getInstance();
        expect(instance1).toBe(instance2);
    });

    test('should create a new instance when none exists', () => {
        RequestManager.instance = null;
        const instance = RequestManager.getInstance();
        expect(instance).toBeInstanceOf(RequestManager);
    });


});
