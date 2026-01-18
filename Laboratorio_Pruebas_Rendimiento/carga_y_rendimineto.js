import http from 'k6/http';     //para realizar solicitudes HTTP
import { check, sleep } from 'k6';  //para realizar verificaciones y pausas
// 1. c) Configuracion del test
export let options = {      //arreglo de configuracion llamado options
    stages: [               //etapas del test
        { duration: '10s', target: 10 }, // Simular 10 usuarios durante 10 segundos, 1ra etapa calentamiento
        { duration: '30s', target: 300 }, // Simular 50 usuarios durante 30 segundos, 2da etapa de carga sostenida()
        { duration: '10s', target: 0 }   // Reducir a 0 usuarios durante 10 segundos, 3ra etapa de enfriamiento
    ],
    thresholds: {  //d) umbrales de rendimiento
        http_req_duration: ['p(95)<500'], // El 95% de peticiones deben completarse en menos de 500ms
        http_req_failed: ['rate<0.01']     // limite de fallos debe ser maximo el 1%
    }
};
// 2. e)Funcion principal del test
export default function () {
    // f) Realizar una solicitud GET a la ruta /api/hello
    const res = http.get('http://localhost:3000/api/hello');
    check(res, {    //g) verificaciones para la respuesta
        'status es 200': (r) => r.status === 200,   //verifica que el estado sea 200(sig exitosa)
        'respuesta en < 500ms': (r) => r.timings.duration < 500,
    });
    sleep(1); // h) pausa de 1 segundo entre solicitudes
}    
