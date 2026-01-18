import http from 'k6/http';
import { check, sleep } from 'k6';
// b. Configurar la prueba
export const options = {
    vus: 20, 
    duration: '20s',
};
export default function () {
    const baseUrl = 'http://localhost:4000/api'; // Asegúrate que sea el puerto del backend completo
    
    // c. Generar datos únicos (VU e iteración)
    const email = `user_concurrent_${__VU}_${__ITER}@espe.edu.ec`;
    const payload = JSON.stringify({ email: email });
    const params = { headers: { 'Content-Type': 'application/json' } };
    // --- PRUEBA POST (Registro) 
    const resPost = http.post(`${baseUrl}/register`, payload, params);
    // --- PRUEBA GET (Perfil) 
    // Primero logueamos para obtener el token necesario para el GET
    const loginRes = http.post(`${baseUrl}/login`, payload, params);
    const token = loginRes.json().token;
    const authParams = { headers: { 'Authorization': token } };
    const resGet = http.get(`${baseUrl}/profile`, authParams);
    // e. Verificar que las respuestas sean OK 
    check(resPost, { 'POST registro exitoso (201)': (r) => r.status === 201 });
    check(resGet, { 'GET perfil exitoso (200)': (r) => r.status === 200 });
    // f. Esperar 1 segundo antes de repetir
    sleep(1);
}