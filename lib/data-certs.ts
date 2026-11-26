import type { Language } from './data';

// Certificados de Platzi (los mismos que publica devmaiter.github.io), de Google (Coursera) y de
// Bitdefender. Cada uno enlaza a su página pública de verificación. Los nombres van como los
// emite cada plataforma.
export interface Certificado {
    nombre: string;
    fecha: string; // ISO, fecha del diploma
    url: string;
}

const PERFIL = 'https://platzi.com/p/f1000161620/';
const ruta = (id: string) => `${PERFIL}ruta/${id}-ruta/diploma/detalle/`;
const curso = (id: string) => `${PERFIL}curso/${id}-course/diploma/detalle/`;

export const rutas: Certificado[] = [
    { nombre: 'Full Stack Developer con JavaScript', fecha: '2026-11-06', url: ruta('100') },
    { nombre: 'Desarrollo Frontend con JavaScript', fecha: '2026-11-06', url: ruta('30065') },
    { nombre: 'Diseño y Desarrollo Frontend', fecha: '2026-11-05', url: ruta('30064') },
    { nombre: 'Fundamentos del Desarrollo Web Profesional', fecha: '2026-11-05', url: ruta('30063') },
    { nombre: 'Desarrollo Frontend con React.js', fecha: '2026-05-31', url: ruta('30068') },
];

export const cursosDestacados: Certificado[] = [
    { nombre: 'Curso de Backend con Node.js: API REST con Express.js', fecha: '2025-07-16', url: curso('2485') },
    { nombre: 'Curso de Introducción a la Administración de Servidores Linux', fecha: '2025-04-07', url: curso('5877') },
    { nombre: 'Curso de Redes de Internet - Profesional', fecha: '2026-02-15', url: curso('1770') },
    { nombre: 'Curso Profesional de Git y GitHub', fecha: '2024-03-14', url: curso('1557') },
    { nombre: 'Curso de React.js: Patrones de Render y Composición', fecha: '2026-07-18', url: curso('2457') },
    { nombre: 'Curso de Vue.js: Componentes y Composition API', fecha: '2026-03-04', url: curso('2820') },
    { nombre: 'Curso de JavaScript Engine (V8) y el Navegador', fecha: '2026-03-04', url: curso('1798') },
    { nombre: 'Curso de Construcción de Oraciones en Inglés', fecha: '2026-01-17', url: curso('8024') },
];

// Google: fecha y nombre de la página pública de Coursera (8 cursos, del 6-feb al 26-may-2025).
// Bitdefender: fecha de emisión de su página pública en verified.cv; vencen a los 2 años.
export const ciberseguridad: Certificado[] = [
    { nombre: 'GravityZone Cloud MSP Security Technical Specialist (Bitdefender)', fecha: '2026-01-03', url: 'https://bitdefender.verified.cv/en/verify/36535686396756' },
    { nombre: 'GravityZone Business Sales (Bitdefender)', fecha: '2025-11-20', url: 'https://bitdefender.verified.cv/en/verify/06946594706855' },
    { nombre: 'Ciberseguridad de Google (Google, Coursera)', fecha: '2025-05-26', url: 'https://www.coursera.org/account/accomplishments/professional-cert/ZHO0BF7BZIIH' },
];

export const textosCertificados: Record<Language, {
    titulo: string;
    resumen: string;
    rutas: string;
    ciber: string;
    cursos: string;
    verTodos: string;
    enCurso: string;
    idioma: string;
    perfil: string;
}> = {
    es: {
        titulo: 'Certificaciones',
        resumen: '6 rutas y 62 cursos aprobados en Platzi entre 2021 y 2026. El certificado de Ciberseguridad de Google (8 cursos) y 2 de Bitdefender GravityZone. Cada diploma tiene su página pública de verificación.',
        rutas: 'Rutas completas',
        ciber: 'Ciberseguridad: Google y Bitdefender',
        cursos: 'Cursos destacados',
        verTodos: 'Ver los 62 certificados en Platzi →',
        enCurso: 'En curso: ruta Programación y Desarrollo de Software (27 %).',
        idioma: 'Inglés: nivel A2.',
        perfil: PERFIL,
    },
    en: {
        titulo: 'Certifications',
        resumen: '6 learning paths and 62 courses completed on Platzi between 2021 and 2026. The Google Cybersecurity certificate (8 courses) and 2 Bitdefender GravityZone credentials. Every diploma has a public verification page. Course names are in Spanish, as Platzi issues them.',
        rutas: 'Completed learning paths',
        ciber: 'Cybersecurity: Google and Bitdefender',
        cursos: 'Featured courses',
        verTodos: 'See all 62 certificates on Platzi →',
        enCurso: 'In progress: Software Programming and Development path (27%).',
        idioma: 'English: A2 level.',
        perfil: PERFIL,
    },
};

export function fechaCorta(iso: string, language: Language): string {
    return new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'es-CO', {
        day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
    }).format(new Date(`${iso}T00:00:00Z`));
}
