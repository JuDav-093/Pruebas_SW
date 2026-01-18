import http from 'k6/http';
import { sleep } from 'k6';
export const options = {
    stages: [
        { duration: '10s', target: 10 },  // Carga base normal
        { duration: '10s', target: 300 }, // Pico súbito (Spike)
        { duration: '30s', target: 300 }, // Mantener el pico
        { duration: '10s', target: 0 },   // Recuperación
    ],
};
export default function () {
    http.get('http://localhost:4000/api/test');
    sleep(1);
}