import Pocketbase from 'pocketbase';

export const client = new Pocketbase('http://127.0.0.1:8090'); // Backend URL

export default client;
