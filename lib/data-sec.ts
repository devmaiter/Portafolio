import type { ProfileData } from './data';

export const secData: Record<'en' | 'es', ProfileData> = {
    en: {
        navbar: {
            items: [
                { label: "Home", href: "#hero" },
                { label: "Skills", href: "#skills" },
                { label: "Experience", href: "#experience" },
                { label: "Education", href: "#education" },
                { label: "Contact", href: "#contact" },
            ]
        },
        hero: {
            title: "Oscar Julián Osorio",
            subtitle: "Secure Software & Networks",
            description: "Developer who designs with security in mind: threat modeling, failure analysis and hardening of the tools I ship — from Windows network utilities to endpoint security support with Bitdefender.",
            availableText: "Available for projects",
            contactButton: "Contact Me"
        },
        skills: {
            title: "Security Skills",
            description: "Practices I apply to my own software and networks.",
            items: [
                { name: "Threat Modeling (STRIDE)", level: 75 },
                { name: "Network Analysis", level: 75 },
                { name: "Secure Authentication", level: 75 },
                { name: "Windows Hardening", level: 70 },
                { name: "Python Scripting", level: 80 },
            ],
            categories: [
                {
                    title: "Analysis",
                    items: ["STRIDE", "FMEA", "Wireshark", "Nmap"]
                },
                {
                    title: "Application",
                    items: ["JWT rotation", "WebAuthn / Passkeys", "OWASP"]
                },
                {
                    title: "Operations",
                    items: ["Hardening", "SHA-256 release verification", "CI"]
                }
            ]
        },
        experience: {
            title: "Security Work",
            items: [
                {
                    company: "Integral IT",
                    role: "Support Engineer",
                    period: "Aug 2025 - Aug 2026",
                    description: "Handled cases for business clients: deploying Bitdefender, one of the most complete enterprise antivirus solutions, keeping the platform up to date, and solving questions and problems. Integral IT works with Bitdefender to offer security services to, among others, hospitals and clinics.",
                    tags: ["Bitdefender", "Endpoint security", "Deployments", "Support"],
                    tagColor: "#f59e0b"
                },
                {
                    company: "NetQuick (open source)",
                    role: "Security & reliability review",
                    period: "2026",
                    location: "Own project",
                    description: "Failure-mode analysis (FMEA) and STRIDE threat model of a Windows network tool that runs with admin rights. Fixed a privilege-escalation path in its scheduled task, made profile storage atomic and added SHA-256 verification to the installer. 135 tests, CI with ruff and coverage.",
                    tags: ["STRIDE", "FMEA", "Python", "Windows", "CI"],
                    tagColor: "#ef4444"
                }
            ]
        },
        education: {
            title: "Education",
            items: [
                {
                    institution: "SENA",
                    degree: "Technologist in Software Analysis and Development (ADSO)",
                    period: "In progress",
                }
            ]
        },
        contact: {
            title: "Get in Touch",
            description: "Need a security review of your tool or network? Write to me.",
            form: {
                name: "Name",
                email: "Email",
                message: "Message",
                send: "Send Message"
            }
        }
    },
    es: {
        navbar: {
            items: [
                { label: "Inicio", href: "#hero" },
                { label: "Habilidades", href: "#skills" },
                { label: "Experiencia", href: "#experience" },
                { label: "Educación", href: "#education" },
                { label: "Contacto", href: "#contact" },
            ]
        },
        hero: {
            title: "Oscar Julián Osorio",
            subtitle: "Software y Redes Seguras",
            description: "Desarrollador que diseña pensando en seguridad: modelado de amenazas, análisis de fallas y endurecimiento de las herramientas que entrego — desde utilidades de red para Windows hasta soporte de seguridad de equipos con Bitdefender.",
            availableText: "Disponible para proyectos",
            contactButton: "Contáctame"
        },
        skills: {
            title: "Habilidades de Seguridad",
            description: "Prácticas que aplico a mi propio software y redes.",
            items: [
                { name: "Modelado de amenazas (STRIDE)", level: 75 },
                { name: "Análisis de redes", level: 75 },
                { name: "Autenticación segura", level: 75 },
                { name: "Hardening en Windows", level: 70 },
                { name: "Scripting Python", level: 80 },
            ],
            categories: [
                {
                    title: "Análisis",
                    items: ["STRIDE", "FMEA", "Wireshark", "Nmap"]
                },
                {
                    title: "Aplicaciones",
                    items: ["Rotación de JWT", "WebAuthn / Passkeys", "OWASP"]
                },
                {
                    title: "Operación",
                    items: ["Hardening", "Verificación SHA-256 de releases", "CI"]
                }
            ]
        },
        experience: {
            title: "Trabajo en Seguridad",
            items: [
                {
                    company: "Integral IT",
                    role: "Ingeniero de soporte",
                    period: "Ago 2025 - Ago 2026",
                    description: "Atención de casos de empresas clientes: despliegue de Bitdefender, una de las soluciones antivirus empresariales más completas, actualización de la plataforma y solución de dudas y problemas. Integral IT trabaja con Bitdefender para ofrecer servicios de seguridad, entre otros, a hospitales y clínicas.",
                    tags: ["Bitdefender", "Seguridad de equipos", "Despliegues", "Soporte"],
                    tagColor: "#f59e0b"
                },
                {
                    company: "NetQuick (open source)",
                    role: "Revisión de seguridad y confiabilidad",
                    period: "2026",
                    location: "Proyecto propio",
                    description: "Análisis de modos de falla (FMEA) y modelo de amenazas STRIDE de una herramienta de red para Windows que corre con permisos de administrador. Corregí una ruta de escalada de privilegios en su tarea programada, hice atómico el guardado de perfiles y agregué verificación SHA-256 al instalador. 135 tests, CI con ruff y cobertura.",
                    tags: ["STRIDE", "FMEA", "Python", "Windows", "CI"],
                    tagColor: "#ef4444"
                }
            ]
        },
        education: {
            title: "Educación",
            items: [
                {
                    institution: "SENA",
                    degree: "Tecnólogo en Análisis y Desarrollo de Software (ADSO)",
                    period: "En curso",
                }
            ]
        },
        contact: {
            title: "Ponte en Contacto",
            description: "¿Necesitas revisar la seguridad de tu herramienta o tu red? Escríbeme.",
            form: {
                name: "Nombre",
                email: "Correo",
                message: "Mensaje",
                send: "Enviar Mensaje"
            }
        }
    }
};
