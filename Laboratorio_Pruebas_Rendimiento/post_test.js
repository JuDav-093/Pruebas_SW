import http from 'k6/http';
import { check, sleep } from 'k6';
export const options = {
    vus: 10,
    duration: '10s',
};
export default function () {
    const url = 'http://localhost:3000/api/data';
    const payload = JSON.stringify({
        nombre: "Anabel Davila", 
        materia: "Pruebas de Software",
        nrc: "27857"
    });
    const params = { headers: { 'Content-Type': 'application/json' } };
    const res = http.post(url, payload, params);
    check(res, { 'status es 201': (r) => r.status === 201 });
    sleep(1);
}