// Demo en esta computadora: sin contraseña, pero solo escucha en 127.0.0.1 (nadie más en la red puede abrirla).
import { crearServidor } from '../servidor/index.mjs';
const env = { ...process.env, ACCESO_CLAVE: '' };
crearServidor({ env }).listen(+(process.env.VOCA_PUERTO || 8792), '127.0.0.1', () => console.log('VOCA local en http://127.0.0.1:' + (process.env.VOCA_PUERTO || 8792)));
