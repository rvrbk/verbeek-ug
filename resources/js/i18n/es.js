import home from './home.es.json'
import solutions from './solutions.es.json'
import showdown from './showdown.es.json'
import privacy from './privacy.es.json'

export default {
    // Showdown game (shared with the server-side SEO layer, see App\Support\Seo)
    showdown,

    // Privacy policy (shared with App\Support\Seo)
    privacy,

    nav: {
        home: 'Inicio',
        services: 'Servicios',
        solutions: 'Soluciones',
        portfolio: 'Portafolio',
        about: 'Nosotros',
        blog: 'Blog',
        contact: 'Contacto'
    },

    seo: {
        home: { title: 'verbeek.ug | Software a medida y automatización para su empresa', description: 'Software a medida, automatización, dinero móvil, menús SMS e IA conectada a sus propios sistemas. Para empresas de todo el mundo, especialmente de África.' },
        services: { title: 'Servicios | verbeek.ug software solutions', description: 'Automatización de procesos, soluciones de IA, plataformas comunitarias colaborativas y consultoría de software independiente, adaptadas a su negocio.' },
        services_ai: { title: "Escaneo e implementación de IA | verbeek.ug software solutions", description: "Descubra dónde rinde la IA en su negocio con un escaneo, compruébelo en un piloto y luego impleméntelo y opérelo. Así trabajamos, paso a paso." },
        portfolio: { title: 'Portafolio | verbeek.ug software solutions', description: 'Las plataformas que hemos creado y que gestionamos: Prompt a Tool, Crowded Airport, Job Scout y Lore, además de MyCanopy, anuncios inmobiliarios para Uganda, y Flowline, flujos de conversación por teléfono, en desarrollo.' },
        about: { title: 'Nosotros | verbeek.ug software solutions', description: 'Quiénes somos y cómo trabajamos: software que resuelve problemas reales de empresas de todo el mundo, con especial atención a África.' },
        contact: { title: 'Contacto | verbeek.ug software solutions', description: 'Contáctenos por formulario, correo o WhatsApp para una primera consulta gratuita sobre su proyecto de software.' },
        card: { title: "Tarjeta de visita | verbeek.ug software solutions", description: "Guarde los datos de contacto de Rik Verbeek, reserve una llamada de presentación o envíe un mensaje." },
        blog: { title: 'Blog | verbeek.ug software solutions', description: 'Artículos y novedades de verbeek.ug software solutions.' }
    },

    solutions,

    common: {
        learn_more: 'Saber más',
        view_more: 'Ver más',
        get_started: 'Empezar',
        free_consultation: 'Consulta gratuita',
        view_services: 'Ver servicios',
        view_portfolio: 'Ver portafolio',
        send_message: 'Enviar mensaje',
        back_to_portfolio: 'Volver al portafolio',
        book_a_call: 'Reservar una llamada',
        close: 'Cerrar',
        visit_site: 'Visitar el sitio',
        toggle_menu: 'Mostrar u ocultar el menú'
    },

    hero: home.hero,
    home: { slides: home.slides, chat: home.chat, gains: home.gains, work_intro: home.work_intro },

    stats: {
        years: 'Años de experiencia',
        platforms: 'Plataformas en funcionamiento',
        airports: 'Aeropuertos en Crowded Airport',
        countries: 'Países y territorios con aeropuertos',
        characters: 'Personajes en Showdown',
        matchups: 'Duelos posibles en Showdown',
        jobs: 'Ofertas de empleo analizadas por Job Scout'
    },

    process: {
        label: 'Cómo trabajamos',
        title: 'Desde la primera llamada hasta el lanzamiento y más allá',
        subtitle: 'Un proceso sencillo y transparente, para que siempre sepa qué viene a continuación.',
        steps: [
            { title: 'Descubrir', text: 'Escuchamos, hacemos las preguntas adecuadas y acordamos qué significa el éxito.' },
            { title: 'Diseñar', text: 'Un plan claro y un prototipo sencillo, para que vea la idea antes de que la construyamos.' },
            { title: 'Construir', text: 'Construimos por pasos pequeños y compartimos el avance a menudo, sin sorpresas.' },
            { title: 'Acompañar', text: 'Lanzamos, corregimos y mejoramos, con 3 meses de corrección de errores gratuita incluidos.' }
        ]
    },

    features: {
        section_label: 'Por qué elegirnos',
        section_title: 'Por qué trabajar con nosotros',
        section_subtitle: 'Descubra lo que distingue nuestro enfoque para las empresas',

        expertise: {
            title: 'Gestionamos lo que creamos',
            text: 'Prompt a Tool, Job Scout y Crowded Airport son plataformas en funcionamiento que hemos creado y que gestionamos nosotros mismos.'
        },
        experience: {
            title: 'Más de 20 años de experiencia',
            text: 'Con más de dos décadas en el desarrollo de software, aportamos una experiencia y una visión inigualables a cada proyecto. Sabemos lo que funciona.'
        },
        support: {
            title: 'Soporte tras el lanzamiento',
            text: '3 meses de corrección de errores y actualizaciones gratuitas. Planes de mantenimiento opcionales para su tranquilidad a largo plazo. Respaldamos nuestro trabajo.'
        }
    },

    cta: {
        section_label: 'Trabajemos juntos',
        section_title: '¿Listo para transformar su negocio?',
        text: 'Explore nuestros servicios, consulte nuestro portafolio o póngase en contacto para hablar de su proyecto. La primera consulta es siempre gratuita.'
    },

    about: {
        hero_subtitle: 'Sobre nosotros',
        hero_title: 'Quiénes somos',
        hero_description: 'Software inteligente para empresas inteligentes',

        story_title: 'Nuestra historia',
        story_text1: 'Con varios años de experiencia en desarrollo web, hemos trabajado con empresas para crear soluciones de software inteligentes. Nuestro camino empezó con la pasión por resolver problemas con tecnología, y desde entonces hemos ayudado a numerosos clientes a transformar sus operaciones con aplicaciones web a medida.',
        story_text2: 'Nos especializamos en crear soluciones empresariales inteligentes, entre ellas automatización de procesos, soluciones de IA y soluciones comunitarias colaborativas. Ya necesite un sitio web sencillo o una aplicación empresarial compleja, podemos ayudarle a hacer realidad su visión.',

        expertise_title: 'Nuestra experiencia',
        expertise_items: {
            business_automation: 'Automatización de procesos',
            ai_solutions: 'Soluciones de IA',
            community_solutions: 'Soluciones comunitarias colaborativas',
            consultancy: 'Consultoría'
        },
        expertise_note: '¿No sabe cuál encaja con su negocio? Le ayudaremos a averiguarlo en una primera consulta gratuita.',

        cta_text: '¿Tiene un proyecto en mente? Hablemos de cómo podemos ayudar a su negocio a crecer con software inteligente.'
    },

    services: {
        hero_subtitle: 'Servicios',
        hero_title: 'Cómo podemos ayudar a su negocio',
        hero_description: 'Software inteligente para empresas inteligentes',

        cta_text: 'Hablemos de qué servicio es el adecuado para su negocio. La primera consulta es siempre gratuita.',
        cta_button: 'Solicitar una consulta gratuita',

        consultancy: {
            label: 'Consultoría',
            title: 'Asesoramiento antes de construir',
            text: 'El buen software empieza con la pregunta correcta. Le ayudamos a entender lo que realmente necesita, lo que costará y lo que conviene dejar fuera, termine o no trabajando con nosotros para construirlo.',
            points: [
                { title: 'Descubrimiento y definición del alcance', text: 'Convertimos una idea vaga o un problema de su negocio en un plan claro y priorizado.' },
                { title: 'Revisión técnica', text: 'Una segunda opinión honesta sobre sus sistemas actuales, su arquitectura o un presupuesto que haya recibido.' },
                { title: 'Hoja de ruta de IA y automatización', text: 'Dónde la IA y la automatización le ahorrarán tiempo de verdad, y dónde no.' },
                { title: 'Acompañamiento práctico', text: 'Apoyo continuo a su equipo mientras construye, con consejos prácticos en lugar de presentaciones.' }
            ]
        },

        items: {
            business_automation: {
                title: 'Automatización de procesos',
                description: 'Agilice sus operaciones con soluciones de automatización inteligentes. Mejore la eficiencia y reduzca el trabajo manual con flujos de trabajo inteligentes.'
            },
            ai_solutions: {
                title: 'Soluciones de IA',
                description: 'Aproveche el poder de la inteligencia artificial para transformar su negocio. Soluciones inteligentes que aprenden, se adaptan y dan resultados.',
                scan: "Descubra dónde rinde la IA con un escaneo, compruébelo en un piloto y luego constrúyalo, opérelo y mídalo. Vea cómo trabajamos."
            },
            community_systems: {
                title: 'Soluciones comunitarias colaborativas',
                description: 'Cree comunidades conectadas con plataformas digitales colaborativas. Implique a los usuarios, comparta información y colabore con eficacia.'
            },
            consultancy: {
                title: 'Consultoría',
                description: '¿No sabe por dónde empezar? Obtenga asesoramiento práctico e independiente sobre su software, sus procesos y dónde pueden ayudar la IA y la automatización, antes de comprometerse a construir nada.'
            }
        }
    },

    // AI scan and implementation page
    aiServices: {
        hero_subtitle: "Escaneo e implementación de IA",
        hero_title: "Una IA que se gana su lugar en su negocio",
        hero_description: "Empezamos por encontrar dónde la IA le ahorrará realmente tiempo o dinero, lo comprobamos en un proceso y solo después lo integramos en su forma de trabajar.",
        back: "Todos los servicios",
        steps_label: "Cómo trabajamos",
        steps_title: "Del escaneo al sistema en producción en cuatro pasos",
        duration: "Duración",
        deliverable: "Usted recibe",
        steps: [
            { name: "Escaneo", duration: "Aproximadamente una semana", text: "Hablamos con las personas que hacen el trabajo, mapeamos sus procesos y revisamos las herramientas y los datos que ya tiene.", deliverable: "Una lista priorizada de casos de uso con el tiempo que se espera ahorrar, los riesgos y una decisión clara de seguir o no." },
            { name: "Piloto", duration: "De dos a cuatro semanas", text: "Construimos el caso de uso más prometedor, pequeño pero real, y lo medimos frente a la situación de partida del escaneo.", deliverable: "Un piloto funcionando, resultados medidos y una decisión sobre si ampliarlo." },
            { name: "Implementación", duration: "Según el alcance", text: "Lo conectamos a sus sistemas, añadimos controles y alternativas, y formamos a las personas que lo usarán.", deliverable: "Un sistema en producción, documentación y un equipo formado." },
            { name: "Operación", duration: "Continua, opcional", text: "Vigilamos la calidad, el costo y el uso, y revisamos los resultados con usted cada mes. Puede asumir el control en cualquier momento.", deliverable: "Una revisión mensual y una lista corta de mejoras." }
        ],
        principles_label: "Principios",
        principles_title: "Cómo mantenemos honesta a la IA",
        principles: [
            { title: "Primero el problema", text: "Partimos de una tarea que le cuesta tiempo o dinero, no de un modelo ni de una moda." },
            { title: "Una persona siempre en el circuito", text: "La IA redacta y sugiere; las personas aprueban todo lo que importa." },
            { title: "Contrastado con sus datos", text: "Los resultados se verifican con sus propios datos, igual que Job Scout comprueba cada afirmación de un CV." }
        ],
        fit_title: "El escaneo también es un buen lugar para parar",
        fit_text: "Si la IA todavía no vale la pena para usted, el escaneo se lo dice, y se queda con el informe de todos modos. Sin obligación de construir con nosotros.",
        cta_title: "Empiece con un escaneo",
        cta_text: "Cuéntenos sobre su negocio y acordaremos con usted el alcance de un escaneo. La primera consulta siempre es gratuita.",
        cta_button: "Reservar una consulta gratuita"
    },

    portfolio: {
        hero_subtitle: 'Portafolio',
        hero_title: 'Nuestro trabajo',
        hero_description: 'Conozca las plataformas que hemos creado y que gestionamos: un generador de prompts de IA para emprendedores, una guía para orientarse en los aeropuertos, un asistente de búsqueda de empleo y una herramienta de supervisión de negocio.',

        cta_text: 'Hablemos de cómo podemos crear una solución inteligente para su negocio o su comunidad.',

        wip: {
            label: 'En marcha',
            title: 'En qué estamos trabajando',
            subtitle: 'Nuevas plataformas que están tomando forma. Las primeras versiones ya están en línea.',
            status: 'En desarrollo',
            title_item: 'MyCanopy',
            tagline: 'Anuncios inmobiliarios de toda Uganda, en un mapa',
            description: 'MyCanopy ayuda a encontrar propiedades en alquiler y venta en toda Uganda. Explore los anuncios en un mapa interactivo, filtre por distrito, ciudad, precio y número de dormitorios, y por apartamentos, casas, terrenos o locales comerciales. Está disponible en inglés y luganda, y vamos ampliando los anuncios sobre la marcha.',
            features: [
                'Búsqueda rápida en el mapa de toda Uganda',
                'Filtros por ubicación, precio, dormitorios y tipo de propiedad',
                'Anuncios de alquiler y venta en inglés y luganda'
            ],
            tags: ['Inmuebles', 'Mapas', 'Uganda'],
            flowline: {
                title_item: 'Flowline',
                tagline: 'Diseñe las conversaciones que la gente tiene en su teléfono',
                description: 'Flowline permite a una organización diseñar las conversaciones cortas que la gente tiene en un teléfono básico: menús, preguntas y respuestas, mostradas por USSD. Construya un flujo paso a paso, pruébelo en una vista previa del teléfono antes de publicarlo y consulte después las respuestas en el panel o mediante una API. Cada organización tiene su propio equipo y ajustes.',
                features: [
                    'Un constructor visual de menús, preguntas y respuestas',
                    'Una vista previa del teléfono para probar un flujo antes de publicarlo',
                    'Resultados en el panel y mediante una API'
                ],
                tags: ['USSD', 'Flujos', 'África']
            }
        },

        items: {
            prompt_tool: {
                title: 'Prompt a Tool',
                tagline: 'Convierta una idea de aplicación en prompts de IA listos para usar',
                description: 'Describa su idea de aplicación en lenguaje sencillo, elija una plataforma (web, iOS, Android o ambas) y Prompt a Tool genera prompts, roles, agentes y habilidades a medida para su aplicación. Permite a emprendedores sin conocimientos técnicos empezar a construir sin tener que aprender a escribir prompts.',
                features: [
                    'Preguntas guiadas en lugar de una página en blanco',
                    'Prompts, roles, agentes y habilidades para su aplicación concreta',
                    'Disponible en 10 idiomas, incluidos el luganda y el suajili'
                ],
                tags: ['IA', 'Prompts', 'Emprendedores']
            },
            job_scout: {
                title: 'Job Scout',
                tagline: 'Un asistente de búsqueda de empleo que solo afirma lo que es cierto',
                description: 'Job Scout recorre portales de empleo en busca de puestos que encajen con sus preferencias, puntúa cada oferta frente a su perfil y redacta un currículum y una carta de presentación a medida para las que usted elija. Cada frase de un documento generado se compara con un registro de hechos sobre usted, para que nada sea inventado.',
                features: [
                    'Recorre portales de empleo y puntúa cada coincidencia frente a su perfil',
                    'Currículums y cartas de presentación a medida para los puestos que elija',
                    'Cada afirmación de un documento se comprueba con sus propios hechos'
                ],
                tags: ['IA', 'Empleo', 'Automatización']
            },
            lore: {
                title: 'Lore',
                tagline: 'Una herramienta para gestionar y ver los procesos propios de su empresa',
                description: 'Lore es una herramienta para gestionar y ver los procesos propios de una empresa. Reúne procedimientos, tareas y plazos en un solo lugar, vigila aquello de lo que dependen esos procesos y le avisa en cuanto uno falla. Es modular y a medida: nuestra propia configuración supervisa sitios web y servidores, controla la caducidad de certificados y dominios, envía alertas por Telegram y mantiene al lado tareas, despliegues y una base de conocimiento. Una tienda, una escuela o una granja tendría una combinación distinta, construida en torno a lo que le importa. También guarda nuestras horas, facturas y contabilidad, y podemos trabajar con todo ello desde Claude.',
                features: [
                    'Comprobaciones, alertas y herramientas elegidas para cada negocio, no un producto fijo',
                    'Incidencias, análisis posteriores y páginas de estado públicas opcionales',
                    'Horas, facturas y contabilidad, también desde un chat con Claude'
                ],
                tags: ['Supervisión', 'A medida', 'Laravel']
            },
            crowded_airport: {
                title: 'Crowded Airport',
                tagline: 'Oriéntese en cualquier aeropuerto del mundo',
                description: 'No vuelva a perderse en el aeropuerto. Elija cualquier aeropuerto en un mapa del mundo interactivo, toque «¿Dónde estoy?» y oriéntese, para encontrar su camino antes de ir corriendo a una puerta de embarque.',
                features: [
                    'Elija entre aeropuertos de todo el mundo',
                    'Un sencillo botón «¿Dónde estoy?» para orientarse',
                    'Construido sobre datos abiertos de OpenStreetMap'
                ],
                tags: ['Viajes', 'Mapas', 'Navegación']
            }
        }
    },

    contact: {
        hero_subtitle: 'Contacto',
        hero_title: 'Póngase en contacto',
        hero_description: '¿Listo para transformar su negocio con software inteligente? Empecemos la conversación. Ofrecemos una consulta gratuita para hablar de sus necesidades.',

        form_title: 'Formulario de contacto',
        form_description: 'Rellene el formulario y le responderemos en un plazo de 24 horas.',

        connect_title: 'Conectemos',

        success_message: '¡Gracias! Le responderemos en un plazo de 24 horas.'
    },

    card: {
        subtitle: "Tarjeta de visita",
        role: "Fundador y desarrollador de software",
        intro: "Software a medida, automatización, dinero móvil e IA conectada a sus propios sistemas.",
        add_contact: "Añadir a contactos",
        call: "Llamar",
        work: "Ver nuestro trabajo",
        qr_title: "Escanee para guardar mi contacto",
        qr_hint: "Apunte la cámara del teléfono al código para abrir mi tarjeta de visita.",
        qr_alt: "Código QR que abre verbeek.ug/card",
        qr_download: "Descargar código QR (SVG)",
        open: "Abrir la tarjeta"
    },

    form: {
        name: 'Nombre completo',
        email: 'Correo electrónico',
        phone: 'Teléfono',
        message: 'Mensaje',
        required: 'Este campo es obligatorio',
        valid_email: 'Introduzca un correo electrónico válido',
        send: 'Enviar mensaje',
        sending: 'Enviando...',
        error_sending: 'Error al enviar el mensaje. Inténtelo de nuevo.'
    },

    contact_info: {
        email: 'Correo electrónico',
        whatsapp: 'WhatsApp',
        linkedin: 'LinkedIn',
        github: 'GitHub'
    },

    blog: {
        hero_subtitle: 'Blog',
        hero_title: 'Ideas y recursos',
        hero_description: 'Ideas y consejos prácticos para ayudar a las empresas a aprovechar la tecnología para crecer y tener éxito.',

        available_articles: 'Artículos disponibles',
        view_all: 'Ver todos los artículos',
        read_more: 'Leer más',
        article_not_found: 'Artículo no encontrado',
        article_not_found_message: 'Este artículo no existe o la URL puede ser incorrecta. Compruebe la URL o explore nuestros artículos disponibles.',
        back_to_blog: 'Volver al blog',
        available_articles_description: 'Explore nuestra colección de artículos sobre desarrollo de software, soluciones empresariales y novedades tecnológicas.',

        cta: {
            label: 'Manténgase al día',
            title: '¿Quiere más ideas?',
            cta_text: 'Suscríbase a nuestro boletín para recibir novedades periódicas sobre tendencias tecnológicas y soluciones empresariales.',
            subscribe: 'Suscribirse'
        },

        categories: {
            warehouse_management: 'Gestión de almacenes',
            business_integration: 'Integración empresarial',
            technology: 'Tecnología',
            business_solutions: 'Soluciones empresariales',
            user_experience: 'Experiencia de usuario',
            business: 'Negocios'
        },

        posts: {
            wms_signs: {
                title: '5 señales de que su explotación agrícola necesita un sistema de gestión de almacén',
                excerpt: '¿Pierde dinero por un mal control del inventario? Descubra las señales de alerta y cómo un WMS puede ayudar a su explotación a reducir el desperdicio y aumentar los beneficios.'
            },
            business_integration: {
                title: 'Cómo la integración de sistemas puede transformar su negocio',
                excerpt: 'Conozca los beneficios de conectar sus sistemas y herramientas para una mayor eficiencia.'
            },
            modern_apps: {
                title: 'El futuro de las aplicaciones empresariales',
                excerpt: 'Descubra por qué las aplicaciones web modernas se están volviendo esenciales para un crecimiento empresarial escalable.'
            },
            smart_software: {
                title: 'Por qué el software inteligente es perfecto para las empresas',
                excerpt: 'Aprenda cómo las aplicaciones empresariales inteligentes pueden ayudar a crecer a su empresa.'
            },
            ux_design: {
                title: 'Cómo crear aplicaciones empresariales fáciles de usar',
                excerpt: 'Una guía para crear interfaces intuitivas para sus aplicaciones empresariales.'
            },
            software_roi: {
                title: 'El retorno de inversión del software inteligente: ¿merece la pena?',
                excerpt: 'Entender el retorno de inversión del desarrollo de software inteligente para su negocio.'
            }
        }
    },

    footer: {
        tagline: 'Software inteligente para empresas inteligentes',
        copyright: 'Todos los derechos reservados.'
    },

    visuals: {
        rent: 'Alquiler',
        sale: 'Venta',
        land: 'Terreno',
        job: {
            tagline: 'Encuentra empleos que le encajan, escribe el currículum',
            found: 'Empleos encontrados para usted',
            match: 'Afinidad',
            cv: 'Currículum a medida',
            verified: 'Cada afirmación verificada',
            r1: 'Desarrollador backend',
            r2: 'Ingeniero full-stack',
            r3: 'Desarrollador Laravel'
        },
        lore: {
            tagline: 'Construido en torno a su negocio',
            pick: 'Elija lo que necesita',
            uptime: 'Disponibilidad',
            stock: 'Niveles de inventario',
            payments: 'Pagos',
            renewals: 'Renovaciones',
            deliveries: 'Entregas',
            status: 'Página de estado',
            setup: 'Su configuración, sus alertas',
            tailored: 'A medida para cada negocio'
        }
    },

    languages: {
        en: 'English',
        fr: 'Français',
        es: 'Español',
        pt: 'Português'
    }
}
