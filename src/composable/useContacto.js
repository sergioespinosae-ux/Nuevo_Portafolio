import { ref } from 'vue';

const WEB3FORMS_ACCESS_KEY = '906312a5-fef4-450f-872e-aef692771dff';

// Codifica los datos para Netlify Forms (requiere application/x-www-form-urlencoded)
const encodeNetlify = (data) =>
    Object.keys(data)
        .map(k => `${encodeURIComponent(k)}=${encodeURIComponent(data[k])}`)
        .join('&');

export function useContacto() {
    const formulario = ref({ nombre: '', email: '', mensaje: '' });
    const errores = ref({});
    const enviando = ref(false);
    const enviado = ref(false);
    const errorEnvio = ref('');

    const validar = () => {
        errores.value = {};
        if (!formulario.value.nombre.trim()) errores.value.nombre = 'El nombre es obligatorio.';
        if (!formulario.value.email.includes('@')) errores.value.email = 'Email no válido.';
        if (!formulario.value.mensaje.trim()) errores.value.mensaje = 'El mensaje no puede estar vacío.';
        return Object.keys(errores.value).length === 0;
    };

    const enviarFormulario = async () => {
        if (!validar()) return;
        enviando.value = true;
        errorEnvio.value = '';

        // Envío a Web3Forms
        const web3Promise = fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
                access_key: WEB3FORMS_ACCESS_KEY,
                name:    formulario.value.nombre,
                email:   formulario.value.email,
                message: formulario.value.mensaje,
            }),
        }).then(r => r.json());

        // Envío a Netlify Forms (solo funciona en producción en Netlify)
        const netlifyPromise = fetch('/', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: encodeNetlify({
                'form-name': 'contacto',
                nombre:  formulario.value.nombre,
                email:   formulario.value.email,
                mensaje: formulario.value.mensaje,
            }),
        }).catch(() => null); // silencioso si no estamos en Netlify

        try {
            const [web3Data] = await Promise.all([web3Promise, netlifyPromise]);

            if (web3Data.success) {
                enviado.value = true;
                formulario.value = { nombre: '', email: '', mensaje: '' };
            } else {
                errorEnvio.value = 'No se pudo enviar el mensaje. Inténtalo de nuevo.';
            }
        } catch {
            errorEnvio.value = 'Error de conexión. Verifica tu internet e inténtalo de nuevo.';
        } finally {
            enviando.value = false;
        }
    };

    return { formulario, errores, enviando, enviado, errorEnvio, enviarFormulario };
}
