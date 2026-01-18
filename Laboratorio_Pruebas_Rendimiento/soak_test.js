import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    stages: [
        { duration: '2m', target: 50 },  // Rampa de subida
        { duration: '10m', target: 50 }, // Carga constante prolongada
        { duration: '2m', target: 0 },   // Rampa de bajada
    ],
};
export default function () {
    http.get('http://localhost:4000/api/test');
    sleep(1);
}