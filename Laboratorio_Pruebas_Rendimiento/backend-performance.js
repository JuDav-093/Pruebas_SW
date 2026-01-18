import http from 'k6/http';
import { check, sleep } from 'k6';
// b. Configurar la prueba
export const options = {
    vus: 50,                // Usuarios virtuales simultáneos
    duration: '30s',        // Tiempo de la prueba
};
export default function () {
    // c. Generar datos únicos (VU = Virtual User, ITER = Iteración)
    const uniqueEmail = `user_${__VU}_${__ITER}@espe.edu.ec`;
    const payload = JSON.stringify({ email: uniqueEmail });
    const params = { headers: { 'Content-Type': 'application/json' } };

    // d. Función por cada usuario virtual
    // 1. Registro automático
    http.post('http://localhost:4000/api/register', payload, params);

    // 2. Login para obtener el token
    const loginRes = http.post('http://localhost:4000/api/login', payload, params);
    const token = loginRes.json().token;

    // 3. Acceso al perfil protegido
    const authHeaders = { headers: { 'Authorization': token } };
    const profileRes = http.get('http://localhost:4000/api/profile', authHeaders);

    // e. Verificar que las respuestas sean OK (200)
    check(profileRes, {
        'acceso a perfil exitoso (200)': (r) => r.status === 200,
    });

    // f. Esperar 1 segundo antes de repetir (comportamiento realista) 
    sleep(1);
}