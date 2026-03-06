export const config = {
    branding: {
        name: "Despacho Jurídico Vázquez y Vázquez",
        slogan: "Justicia y Resultados",
        logo: "VÁZQUEZ & VÁZQUEZ",
    },

    landingClientId: "b1f1964c-d33c-44ca-9190-e7e24c5d9971",

    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL || "",
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || "",
    },

    analytics: {
        webhookUrl: import.meta.env.VITE_SPEED_WEBHOOK || "",
    },

    bookingUrl: "#contact",
    paymentLink: "https://buy.stripe.com/",
    googleMapsReviewUrl: "",

    dynamicContent: {
        city: "Chetumal",
        localAnchor: "Fracc. Miraflores",
        stats: {
            casesWon: 850,
            experienceYears: 15,
            recoveredAmount: "50"
        },
        specialization: {
            title: "Integral",
            pain: "Incertidumbre Legal",
            ego: "Tranquilidad",
            hook: "Justicia y Resultados"
        },
        roadmap: [
            { step: "01", title: "Diagnóstico", desc: "Evaluación inicial de su situación legal en 24h." },
            { step: "02", title: "Estrategia", desc: "Planificación detallada de la defensa o gestión." },
            { step: "03", title: "Resolución", desc: "Ejecución legal para obtener resultados tangibles." }
        ],
        pricing: {
            basic: "Asesoría Inicial",
            comprehensive: "Defensa Legal",
            retainer: "Gestión Continua"
        }
    },

    testimonials: [
        {
            name: "Cliente Confidencial",
            role: "Derecho Familiar",
            text: "Resolvieron mi divorcio y custodia con un trato muy humano y profesional.",
            tags: ["Empatía", "Eficacia"]
        },
        {
            name: "Empresa Local",
            role: "Gestión Laboral",
            text: "Excelente manejo de nuestros contratos y conflictos laborales.",
            tags: ["Corporativo"]
        },
        {
            name: "Familia Hernández",
            role: "Bienes Raíces",
            text: "Nos dieron seguridad jurídica en la compra de nuestra casa.",
            tags: ["Inmobiliario"]
        }
    ],

    demoUser: {
        name: "Cliente",
        email: "contacto@despachovazquezyvazquez.com",
        whatsapp: "+525540336941"
    },

    contact: {
        phone: "+52 55 4033 6941",
        address: "Calle manuel acuña S/N entre lombardo Toledano y Emilio pórtes Gil Mza 32, lote 16, fracc. Miraflores., Chetumal, Mexico",
        email: "contacto@despachovazquezyvazquez.com",
        mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3781.797456789!2d-88.3246829!3d18.5149396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f5bbdf9fdc42c53%3A0xc9008f4ee72267a5!2sDespacho%20Jur%C3%ADdico%20V%C3%A1zquez%20y%20V%C3%A1zquez!5e0!3m2!1ses!2smx!4v1709250000000!5m2!1ses!2smx"
    }
};
