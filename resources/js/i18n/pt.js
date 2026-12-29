import home from './home.pt.json'
import solutions from './solutions.pt.json'
import showdown from './showdown.pt.json'
import privacy from './privacy.pt.json'

export default {
    // Showdown game (shared with the server-side SEO layer, see App\Support\Seo)
    showdown,

    // Privacy policy (shared with App\Support\Seo)
    privacy,

    nav: {
        home: 'Início',
        services: 'Serviços',
        solutions: 'Soluções',
        portfolio: 'Portefólio',
        about: 'Sobre nós',
        blog: 'Blogue',
        contact: 'Contacto'
    },

    seo: {
        home: { title: 'verbeek.ug | Software à medida e automação para a sua empresa', description: 'Software à medida, automação, dinheiro móvel, menus SMS e IA ligada aos seus próprios sistemas. Para empresas de todo o mundo, com foco em África.' },
        services: { title: 'Serviços | verbeek.ug software solutions', description: 'Automação de processos, soluções de IA, plataformas comunitárias colaborativas e consultoria de software independente, adaptadas ao seu negócio.' },
        services_ai: { title: "Scan e implementação de IA | verbeek.ug software solutions", description: "Descubra onde a IA compensa no seu negócio com um scan, comprove-a num piloto e depois implemente-a e opere-a. Veja como trabalhamos, passo a passo." },
        portfolio: { title: 'Portefólio | verbeek.ug software solutions', description: 'As plataformas que criámos e gerimos: Prompt a Tool, Crowded Airport, Job Scout e Lore, além do MyCanopy, anúncios imobiliários para o Uganda, e do Flowline, fluxos de conversa por telemóvel, em desenvolvimento.' },
        about: { title: 'Sobre nós | verbeek.ug software solutions', description: 'Quem somos e como trabalhamos: software que resolve problemas reais de empresas de todo o mundo, com especial atenção a África.' },
        contact: { title: 'Contacto | verbeek.ug software solutions', description: 'Contacte-nos por formulário, e-mail ou WhatsApp para uma primeira consulta gratuita sobre o seu projeto de software.' },
        card: { title: "Cartão de visita | verbeek.ug software solutions", description: "Guarde os contactos de Rik Verbeek, marque uma chamada de apresentação ou envie uma mensagem." },
        blog: { title: 'Blogue | verbeek.ug software solutions', description: 'Artigos e novidades da verbeek.ug software solutions.' }
    },

    solutions,

    common: {
        learn_more: 'Saber mais',
        view_more: 'Ver mais',
        get_started: 'Começar',
        free_consultation: 'Consulta gratuita',
        view_services: 'Ver serviços',
        view_portfolio: 'Ver portefólio',
        send_message: 'Enviar mensagem',
        back_to_portfolio: 'Voltar ao portefólio',
        book_a_call: 'Marcar uma chamada',
        close: 'Fechar',
        visit_site: 'Visitar o site',
        toggle_menu: 'Mostrar ou ocultar o menu'
    },

    hero: home.hero,
    home: { slides: home.slides, chat: home.chat, gains: home.gains, work_intro: home.work_intro },

    stats: {
        years: 'Anos de experiência',
        platforms: 'Plataformas em funcionamento',
        airports: 'Aeroportos no Crowded Airport',
        countries: 'Países e territórios com aeroportos',
        characters: 'Personagens no Showdown',
        matchups: 'Duelos possíveis no Showdown',
        jobs: 'Ofertas de emprego analisadas pelo Job Scout'
    },

    process: {
        label: 'Como trabalhamos',
        title: 'Da primeira chamada ao lançamento, e depois',
        subtitle: 'Um processo simples e transparente, para que saiba sempre o que vem a seguir.',
        steps: [
            { title: 'Descobrir', text: 'Ouvimos, fazemos as perguntas certas e combinamos o que significa sucesso.' },
            { title: 'Desenhar', text: 'Um plano claro e um protótipo simples, para que veja a ideia antes de a construirmos.' },
            { title: 'Construir', text: 'Construímos em passos pequenos e partilhamos o progresso com frequência, sem surpresas.' },
            { title: 'Acompanhar', text: 'Lançamos, corrigimos e melhoramos, com 3 meses de correção de erros gratuita incluídos.' }
        ]
    },

    features: {
        section_label: 'Porquê escolher-nos',
        section_title: 'Porquê trabalhar connosco',
        section_subtitle: 'Descubra o que distingue a nossa abordagem para as empresas',

        expertise: {
            title: 'Gerimos o que criamos',
            text: 'Prompt a Tool, Job Scout e Crowded Airport são plataformas em funcionamento que criámos e gerimos nós próprios.'
        },
        experience: {
            title: 'Mais de 20 anos de experiência',
            text: 'Com mais de duas décadas no desenvolvimento de software, trazemos uma experiência e uma visão inigualáveis a cada projeto. Sabemos o que funciona.'
        },
        support: {
            title: 'Apoio após o lançamento',
            text: '3 meses de correção de erros e atualizações gratuitas. Planos de manutenção opcionais para a sua tranquilidade a longo prazo. Garantimos o nosso trabalho.'
        }
    },

    cta: {
        section_label: 'Vamos trabalhar juntos',
        section_title: 'Pronto para transformar o seu negócio?',
        text: 'Explore os nossos serviços, veja o nosso portefólio ou entre em contacto para falar do seu projeto. A primeira consulta é sempre gratuita.'
    },

    about: {
        hero_subtitle: 'Sobre nós',
        hero_title: 'Quem somos',
        hero_description: 'Software inteligente para empresas inteligentes',

        story_title: 'A nossa história',
        story_text1: 'Com vários anos de experiência em desenvolvimento web, trabalhámos com empresas para criar soluções de software inteligentes. O nosso percurso começou com a paixão por resolver problemas através da tecnologia, e desde então ajudámos muitos clientes a transformar as suas operações com aplicações web à medida.',
        story_text2: 'Especializamo-nos em criar soluções empresariais inteligentes, incluindo automação de processos, soluções de IA e soluções comunitárias colaborativas. Quer precise de um site simples ou de uma aplicação empresarial complexa, podemos ajudar a concretizar a sua visão.',

        expertise_title: 'A nossa experiência',
        expertise_items: {
            business_automation: 'Automação de processos',
            ai_solutions: 'Soluções de IA',
            community_solutions: 'Soluções comunitárias colaborativas',
            consultancy: 'Consultoria'
        },
        expertise_note: 'Não tem a certeza de qual se adequa ao seu negócio? Ajudamos a descobrir numa primeira consulta gratuita.',

        cta_text: 'Tem um projeto em mente? Vamos ver como podemos ajudar o seu negócio a crescer com software inteligente.'
    },

    services: {
        hero_subtitle: 'Serviços',
        hero_title: 'Como podemos ajudar o seu negócio',
        hero_description: 'Software inteligente para empresas inteligentes',

        cta_text: 'Vamos ver que serviço é o certo para o seu negócio. A primeira consulta é sempre gratuita.',
        cta_button: 'Pedir uma consulta gratuita',

        consultancy: {
            label: 'Consultoria',
            title: 'Aconselhamento antes de construir',
            text: 'Um bom software começa com a pergunta certa. Ajudamo-lo a perceber o que realmente precisa, o que isso vai exigir e o que deixar de fora, quer acabe ou não por trabalhar connosco para o construir.',
            points: [
                { title: 'Descoberta e definição do âmbito', text: 'Transformamos uma ideia vaga ou um problema do seu negócio num plano claro e priorizado.' },
                { title: 'Revisão técnica', text: 'Uma segunda opinião honesta sobre os seus sistemas atuais, a arquitetura ou um orçamento que tenha recebido.' },
                { title: 'Roteiro de IA e automação', text: 'Onde a IA e a automação vão realmente poupar-lhe tempo, e onde não vão.' },
                { title: 'Acompanhamento prático', text: 'Apoio contínuo à sua equipa enquanto constrói, com conselhos práticos em vez de apresentações.' }
            ]
        },

        items: {
            business_automation: {
                title: 'Automação de processos',
                description: 'Simplifique as suas operações com soluções de automação inteligentes. Melhore a eficiência e reduza o trabalho manual com fluxos de trabalho inteligentes.'
            },
            ai_solutions: {
                title: 'Soluções de IA',
                description: 'Aproveite o poder da inteligência artificial para transformar o seu negócio. Soluções inteligentes que aprendem, se adaptam e dão resultados.',
                scan: "Descubra onde a IA compensa com um scan, comprove-a num piloto e depois construa-a, opere-a e meça-a. Veja como trabalhamos."
            },
            community_systems: {
                title: 'Soluções comunitárias colaborativas',
                description: 'Crie comunidades ligadas com plataformas digitais colaborativas. Envolva os utilizadores, partilhe informação e colabore com eficácia.'
            },
            consultancy: {
                title: 'Consultoria',
                description: 'Não sabe por onde começar? Obtenha aconselhamento prático e independente sobre o seu software, os seus processos e onde a IA e a automação podem ajudar, antes de se comprometer a construir seja o que for.'
            }
        }
    },

    // AI scan and implementation page
    aiServices: {
        hero_subtitle: "Scan e implementação de IA",
        hero_title: "IA que merece o seu lugar no seu negócio",
        hero_description: "Começamos por descobrir onde a IA lhe vai poupar realmente tempo ou dinheiro, comprovamo-lo num processo e só depois o integramos na sua forma de trabalhar.",
        back: "Todos os serviços",
        steps_label: "Como trabalhamos",
        steps_title: "Do scan ao sistema em produção em quatro passos",
        duration: "Duração",
        deliverable: "Recebe",
        steps: [
            { name: "Scan", duration: "Cerca de uma semana", text: "Falamos com as pessoas que fazem o trabalho, mapeamos os seus processos e analisamos as ferramentas e os dados que já tem.", deliverable: "Uma lista priorizada de casos de uso com o tempo que se espera poupar, os riscos e uma decisão clara de avançar ou não." },
            { name: "Piloto", duration: "Duas a quatro semanas", text: "Construímos o caso de uso mais promissor, pequeno mas real, e medimo-lo face à situação de partida do scan.", deliverable: "Um piloto a funcionar, resultados medidos e uma decisão sobre se o alargar." },
            { name: "Implementação", duration: "Consoante o âmbito", text: "Ligamo-lo aos seus sistemas, acrescentamos verificações e alternativas, e formamos as pessoas que o vão usar.", deliverable: "Um sistema em produção, documentação e uma equipa formada." },
            { name: "Operação", duration: "Contínua, opcional", text: "Acompanhamos a qualidade, o custo e a utilização, e revemos os resultados consigo todos os meses. Pode assumir o controlo a qualquer momento.", deliverable: "Uma revisão mensal e uma lista curta de melhorias." }
        ],
        principles_label: "Princípios",
        principles_title: "Como mantemos a IA honesta",
        principles: [
            { title: "Primeiro o problema", text: "Partimos de uma tarefa que lhe custa tempo ou dinheiro, não de um modelo nem de uma moda." },
            { title: "Uma pessoa fica sempre no circuito", text: "A IA redige e sugere; as pessoas aprovam tudo o que importa." },
            { title: "Confrontado com os seus factos", text: "Os resultados são verificados com os seus próprios dados, tal como o Job Scout verifica cada afirmação de um CV." }
        ],
        fit_title: "O scan também é um bom sítio para parar",
        fit_text: "Se a IA ainda não compensa para si, o scan diz-lhe, e fica com o relatório de qualquer forma. Sem obrigação de construir connosco.",
        cta_title: "Comece com um scan",
        cta_text: "Fale-nos do seu negócio e combinaremos consigo o âmbito de um scan. A primeira consulta é sempre gratuita.",
        cta_button: "Marcar uma consulta gratuita"
    },

    portfolio: {
        hero_subtitle: 'Portefólio',
        hero_title: 'O nosso trabalho',
        hero_description: 'Conheça as plataformas que criámos e gerimos: um gerador de prompts de IA para empreendedores, um guia para se orientar nos aeroportos, um assistente de procura de emprego e uma ferramenta de monitorização de negócio.',

        cta_text: 'Vamos ver como podemos criar uma solução inteligente para o seu negócio ou a sua comunidade.',

        wip: {
            label: 'Em curso',
            title: 'No que estamos a trabalhar',
            subtitle: 'Novas plataformas a ganhar forma. As primeiras versões já estão no ar.',
            status: 'Em desenvolvimento',
            title_item: 'MyCanopy',
            tagline: 'Anúncios imobiliários de todo o Uganda, num mapa',
            description: 'O MyCanopy ajuda a encontrar imóveis para arrendar e comprar em todo o Uganda. Explore os anúncios num mapa interativo, filtre por distrito, cidade, preço e número de quartos, e por apartamentos, casas, terrenos ou espaços comerciais. Está disponível em inglês e luganda, e vamos aumentando os anúncios pelo caminho.',
            features: [
                'Pesquisa rápida no mapa de todo o Uganda',
                'Filtros por localização, preço, quartos e tipo de imóvel',
                'Anúncios de arrendamento e venda em inglês e luganda'
            ],
            tags: ['Imóveis', 'Mapas', 'Uganda'],
            flowline: {
                title_item: 'Flowline',
                tagline: 'Desenhe as conversas que as pessoas têm no telemóvel',
                description: 'O Flowline permite a uma organização desenhar as conversas curtas que as pessoas têm num telemóvel básico: menus, perguntas e respostas, apresentados por USSD. Construa um fluxo passo a passo, experimente-o numa pré-visualização do telemóvel antes de o publicar e consulte depois as respostas no painel ou através de uma API. Cada organização tem a sua própria equipa e definições.',
                features: [
                    'Um construtor visual de menus, perguntas e respostas',
                    'Uma pré-visualização do telemóvel para testar um fluxo antes de o publicar',
                    'Resultados no painel e através de uma API'
                ],
                tags: ['USSD', 'Fluxos', 'África']
            }
        },

        items: {
            prompt_tool: {
                title: 'Prompt a Tool',
                tagline: 'Transforme uma ideia de aplicação em prompts de IA prontos a usar',
                description: 'Descreva a sua ideia de aplicação em linguagem simples, escolha uma plataforma (web, iOS, Android ou ambas) e o Prompt a Tool gera prompts, funções, agentes e competências à medida da sua aplicação. Permite que empreendedores sem conhecimentos técnicos comecem a construir sem terem de aprender a escrever prompts.',
                features: [
                    'Perguntas guiadas em vez de uma página em branco',
                    'Prompts, funções, agentes e competências para a sua aplicação concreta',
                    'Disponível em 10 línguas, incluindo luganda e suaíli'
                ],
                tags: ['IA', 'Prompts', 'Empreendedores']
            },
            job_scout: {
                title: 'Job Scout',
                tagline: 'Um assistente de procura de emprego que só afirma o que é verdade',
                description: 'O Job Scout pesquisa portais de emprego à procura de vagas que correspondam às suas preferências, pontua cada anúncio face ao seu perfil e escreve um currículo e uma carta de apresentação à medida para as que escolher. Cada frase de um documento gerado é comparada com um registo de factos sobre si, para que nada seja inventado.',
                features: [
                    'Pesquisa portais de emprego e pontua cada correspondência face ao seu perfil',
                    'Currículos e cartas de apresentação à medida para as vagas que escolher',
                    'Cada afirmação de um documento é verificada com os seus próprios factos'
                ],
                tags: ['IA', 'Emprego', 'Automação']
            },
            lore: {
                title: 'Lore',
                tagline: 'Uma ferramenta para gerir e ver os processos próprios da sua empresa',
                description: 'O Lore é uma ferramenta para gerir e ver os processos próprios de uma empresa. Reúne procedimentos, tarefas e prazos num só lugar, vigia aquilo de que esses processos dependem e avisa-o assim que um falha. É modular e à medida: a nossa própria configuração monitoriza sites e servidores, acompanha a expiração de certificados e domínios, envia alertas por Telegram e mantém ao lado tarefas, implementações e uma base de conhecimento. Uma loja, uma escola ou uma quinta teria uma combinação diferente, construída em torno do que lhe importa. Também guarda as nossas horas, faturas e contabilidade, e podemos trabalhar com tudo isso a partir do Claude.',
                features: [
                    'Verificações, alertas e ferramentas escolhidos para cada negócio, não um produto fixo',
                    'Incidentes, análises posteriores e páginas de estado públicas opcionais',
                    'Horas, faturas e contabilidade, também numa conversa com o Claude'
                ],
                tags: ['Monitorização', 'À medida', 'Laravel']
            },
            crowded_airport: {
                title: 'Crowded Airport',
                tagline: 'Oriente-se em qualquer aeroporto do mundo',
                description: 'Nunca mais se perca no aeroporto. Escolha qualquer aeroporto num mapa-múndi interativo, toque em «Onde estou?» e oriente-se, para encontrar o seu caminho antes de correr para uma porta de embarque.',
                features: [
                    'Escolha entre aeroportos de todo o mundo',
                    'Um simples botão «Onde estou?» para se orientar',
                    'Construído com dados abertos do OpenStreetMap'
                ],
                tags: ['Viagens', 'Mapas', 'Navegação']
            }
        }
    },

    contact: {
        hero_subtitle: 'Contacto',
        hero_title: 'Entre em contacto',
        hero_description: 'Pronto para transformar o seu negócio com software inteligente? Vamos começar a conversa. Oferecemos uma consulta gratuita para falar das suas necessidades.',

        form_title: 'Formulário de contacto',
        form_description: 'Preencha o formulário abaixo e responderemos no prazo de 24 horas.',

        connect_title: 'Vamos ligar-nos',

        success_message: 'Obrigado! Responderemos no prazo de 24 horas.'
    },

    card: {
        subtitle: "Cartão de visita",
        role: "Fundador e programador de software",
        intro: "Software à medida, automação, dinheiro móvel e IA ligada aos seus próprios sistemas.",
        add_contact: "Adicionar aos contactos",
        call: "Ligar",
        work: "Ver o nosso trabalho",
        qr_title: "Digitalize para guardar o meu contacto",
        qr_hint: "Aponte a câmara do telemóvel para o código para abrir o meu cartão de visita.",
        qr_alt: "Código QR que abre verbeek.ug/card",
        qr_download: "Transferir código QR (SVG)",
        open: "Abrir o cartão"
    },

    form: {
        name: 'Nome completo',
        email: 'E-mail',
        phone: 'Telefone',
        message: 'Mensagem',
        required: 'Este campo é obrigatório',
        valid_email: 'Introduza um e-mail válido',
        send: 'Enviar mensagem',
        sending: 'A enviar...',
        error_sending: 'Erro ao enviar a mensagem. Tente novamente.'
    },

    contact_info: {
        email: 'E-mail',
        whatsapp: 'WhatsApp',
        linkedin: 'LinkedIn',
        github: 'GitHub'
    },

    blog: {
        hero_subtitle: 'Blogue',
        hero_title: 'Ideias e recursos',
        hero_description: 'Ideias e dicas práticas para ajudar as empresas a aproveitar a tecnologia para crescer e ter sucesso.',

        available_articles: 'Artigos disponíveis',
        view_all: 'Ver todos os artigos',
        read_more: 'Ler mais',
        article_not_found: 'Artigo não encontrado',
        article_not_found_message: 'Este artigo não existe ou o URL pode estar incorreto. Verifique o URL ou explore os nossos artigos disponíveis.',
        back_to_blog: 'Voltar ao blogue',
        available_articles_description: 'Explore a nossa coleção de artigos sobre desenvolvimento de software, soluções empresariais e novidades tecnológicas.',

        cta: {
            label: 'Mantenha-se a par',
            title: 'Quer mais ideias?',
            cta_text: 'Subscreva a nossa newsletter para receber novidades regulares sobre tendências tecnológicas e soluções empresariais.',
            subscribe: 'Subscrever'
        },

        categories: {
            warehouse_management: 'Gestão de armazéns',
            business_integration: 'Integração empresarial',
            technology: 'Tecnologia',
            business_solutions: 'Soluções empresariais',
            user_experience: 'Experiência do utilizador',
            business: 'Negócios'
        },

        posts: {
            wms_signs: {
                title: '5 sinais de que a sua exploração agrícola precisa de um sistema de gestão de armazém',
                excerpt: 'Está a perder dinheiro por um mau controlo do stock? Descubra os sinais de alerta e como um WMS pode ajudar a sua exploração a reduzir o desperdício e a aumentar os lucros.'
            },
            business_integration: {
                title: 'Como a integração de sistemas pode transformar o seu negócio',
                excerpt: 'Conheça os benefícios de ligar os seus sistemas e ferramentas para uma maior eficiência.'
            },
            modern_apps: {
                title: 'O futuro das aplicações empresariais',
                excerpt: 'Descubra porque é que as aplicações web modernas se estão a tornar essenciais para um crescimento empresarial escalável.'
            },
            smart_software: {
                title: 'Porque é que o software inteligente é perfeito para as empresas',
                excerpt: 'Saiba como as aplicações empresariais inteligentes podem ajudar a sua empresa a crescer.'
            },
            ux_design: {
                title: 'Como criar aplicações empresariais fáceis de usar',
                excerpt: 'Um guia para criar interfaces intuitivas para as suas aplicações empresariais.'
            },
            software_roi: {
                title: 'O retorno do investimento em software inteligente: compensa?',
                excerpt: 'Perceber o retorno do investimento no desenvolvimento de software inteligente para o seu negócio.'
            }
        }
    },

    footer: {
        tagline: 'Software inteligente para empresas inteligentes',
        copyright: 'Todos os direitos reservados.'
    },

    visuals: {
        rent: 'Arrendar',
        sale: 'Venda',
        land: 'Terreno',
        job: {
            tagline: 'Encontra os empregos que lhe servem, escreve o currículo',
            found: 'Empregos encontrados para si',
            match: 'Afinidade',
            cv: 'Currículo à medida',
            verified: 'Cada afirmação verificada',
            r1: 'Programador backend',
            r2: 'Engenheiro full-stack',
            r3: 'Programador Laravel'
        },
        lore: {
            tagline: 'Construído em torno do seu negócio',
            pick: 'Escolha o que precisa',
            uptime: 'Disponibilidade',
            stock: 'Níveis de stock',
            payments: 'Pagamentos',
            renewals: 'Renovações',
            deliveries: 'Entregas',
            status: 'Página de estado',
            setup: 'A sua configuração, os seus alertas',
            tailored: 'À medida de cada negócio'
        }
    },

    languages: {
        en: 'English',
        fr: 'Français',
        es: 'Español',
        pt: 'Português'
    }
}
