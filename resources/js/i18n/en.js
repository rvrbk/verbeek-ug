import home from './home.en.json'
import solutions from './solutions.en.json'
import showdown from './showdown.en.json'
import privacy from './privacy.en.json'

export default {
    // Showdown game (shared with the server-side SEO layer, see App\Support\Seo)
    showdown,

    // Privacy policy (shared with App\Support\Seo)
    privacy,

    // Navigation
    nav: {
        home: 'Home',
        services: 'Services',
        solutions: 'Solutions',
        portfolio: 'Portfolio',
        about: 'About',
        blog: 'Blog',
        contact: 'Contact'
    },
    
    // SEO (page titles and descriptions)
    seo: {
        home: { title: 'verbeek.ug | Custom Software and Automation for Your Business', description: 'Custom software, automation, mobile money, SMS menus and AI connected to your own systems. Built for businesses worldwide, with a focus on Africa.' },
        services: { title: 'Services | verbeek.ug software solutions', description: 'Business automation, AI solutions, community crowd sourced platforms and independent software consultancy, tailored to your business.' },
        services_ai: { title: "AI Scan & Implementation | verbeek.ug software solutions", description: "Find out where AI pays off in your business with an AI Scan, prove it in a pilot, then have it built and run. See how we work, step by step." },
        portfolio: { title: 'Portfolio | verbeek.ug software solutions', description: 'Platforms we have built and run: Prompt a Tool, Crowded Airport, Job Scout and Lore, plus MyCanopy, property listings for Uganda, and Flowline, phone conversation flows, currently in development.' },
        about: { title: 'About | verbeek.ug software solutions', description: 'Who we are and how we work: software that solves real business problems for companies around the world, with a focus on Africa.' },
        contact: { title: 'Contact | verbeek.ug software solutions', description: 'Get in touch by form, email or WhatsApp for a free first consultation about your software project.' },
        card: { title: "Business card | verbeek.ug software solutions", description: "Save Rik Verbeek's contact details, book an introduction call or send a message." },
        blog: { title: 'Blog | verbeek.ug software solutions', description: 'Articles and updates from verbeek.ug software solutions.' }
    },

    // Solutions pages (shared with the server-side SEO layer, see App\Support\Seo)
    solutions,

    // Common
    common: {
        learn_more: 'Learn More',
        view_more: 'View More',
        get_started: 'Get Started',
        free_consultation: 'Free Consultation',
        view_services: 'View Services',
        view_portfolio: 'View Portfolio',
        send_message: 'Send Message',
        back_to_portfolio: 'Back to Portfolio',
        book_a_call: 'Book a Call',
        close: 'Close',
        visit_site: 'Visit Site',
        toggle_menu: 'Toggle menu'
    },
    
    // Hero Section (Home)
    hero: home.hero,
    home: { slides: home.slides, chat: home.chat, gains: home.gains, work_intro: home.work_intro },
    
    // Stats strip (Home)
    stats: {
        years: 'Years of experience',
        platforms: 'Live platforms',
        airports: 'Airports on Crowded Airport',
        countries: 'Countries and territories with airports',
        characters: 'Characters in Showdown',
        matchups: 'Possible Showdown match-ups',
        jobs: 'Job postings scanned by Job Scout'
    },

    // Process (Home)
    process: {
        label: 'How we work',
        title: 'From first call to launch and beyond',
        subtitle: 'A simple, transparent process, so you always know what happens next.',
        steps: [
            { title: 'Discover', text: 'We listen, ask the right questions and agree what success looks like.' },
            { title: 'Design', text: 'A clear plan and a simple prototype, so you can see the idea before we build it.' },
            { title: 'Build', text: 'We build in small steps and share progress often, so there are no surprises.' },
            { title: 'Support', text: 'We launch, fix and improve, with 3 months of free bug fixes included.' }
        ]
    },

    // Features Section (Home)
    features: {
        section_label: 'Why Choose Us',
        section_title: 'Why Work With Us',
        section_subtitle: 'Discover what sets our approach apart for businesses',
        
        expertise: {
            title: 'We Run What We Build',
            text: 'Prompt a Tool, Job Scout and Crowded Airport are live platforms that we built and run ourselves.'
        },
        experience: {
            title: '20+ Years of Experience',
            text: 'With over two decades in software development, we bring unmatched expertise and insight to every project. We understand what works.'
        },
        support: {
            title: 'Post-Launch Support',
            text: '3 months of free bug fixes and updates. Optional maintenance plans for long-term peace of mind. We stand behind our work.'
        }
    },
    
    // CTA Section
    cta: {
        section_label: "Let's Work Together",
        section_title: 'Ready to Transform Your Business?',
        text: 'Explore our services, view our portfolio, or get in touch to discuss your project. First consultation is always free.'
    },
    
    // About Page
    about: {
        hero_subtitle: 'About Us',
        hero_title: 'Who We Are',
        hero_description: 'Smart Software for Smart Businesses',
        
        story_title: 'Our Story',
        story_text1: 'With several years of experience in web development, we\'ve worked with businesses to create smart software solutions. Our journey started with a passion for solving problems through technology, and we\'ve since helped numerous clients transform their operations through tailored web applications.',
        story_text2: 'We specialize in building smart business solutions including business automation, AI solutions, and community crowd sourced solutions. Whether you need a simple website or a complex business application, we can help bring your vision to life.',
        
        expertise_title: 'Our Expertise',
        expertise_items: {
            business_automation: 'Business Automation',
            ai_solutions: 'AI Solutions',
            community_solutions: 'Community Crowd Sourced Solutions',
            consultancy: 'Consultancy'
        },
        expertise_note: 'Not sure which one fits your business? We will help you work it out in a free first consultation.',
        
        cta_text: 'Have a project in mind? Let\'s discuss how we can help your business grow with smart software.'
    },
    
    // Services Page
    services: {
        hero_subtitle: 'Services',
        hero_title: 'How We Can Help Your Business',
        hero_description: 'Smart Software for Smart Businesses',
        
        cta_text: 'Let\'s discuss which service is right for your business. First consultation is always free.',
        cta_button: 'Get a Free Consultation',

        consultancy: {
            label: 'Consultancy',
            title: 'Advice before you build',
            text: 'Good software starts with the right question. We help you understand what you actually need, what it will take and what to leave out, whether or not you end up working with us to build it.',
            points: [
                { title: 'Discovery & scoping', text: 'We turn a vague idea or a business pain point into a clear, prioritised plan.' },
                { title: 'Technical review', text: 'An honest second opinion on your existing systems, architecture or a quote you have received.' },
                { title: 'AI & automation roadmap', text: 'Where AI and automation will really save you time, and where they will not.' },
                { title: 'Hands-on guidance', text: 'Ongoing support for your team while you build, with practical advice rather than slide decks.' }
            ]
        },
        
        items: {
            business_automation: {
                title: 'Business Automation',
                description: 'Streamline your operations with smart automation solutions. Improve efficiency and reduce manual work with intelligent workflows.'
            },
            ai_solutions: {
                title: 'AI Solutions',
                description: 'Harness the power of artificial intelligence to transform your business. Smart solutions that learn, adapt, and deliver results.',
                scan: "Find out where AI pays off with a scan, prove it in a pilot, then have it built, run and measured. See how we work."
            },
            community_systems: {
                title: 'Community Crowd Sourced Solutions',
                description: 'Build connected communities with crowd sourced digital platforms. Engage users, share information, and collaborate effectively.'
            },
            consultancy: {
                title: 'Consultancy',
                description: 'Not sure where to start? Get practical, independent advice on your software, processes and where AI and automation can help, before you commit to building anything.'
            }
        }
    },
    
    // Portfolio Page
    // AI scan and implementation page
    aiServices: {
        hero_subtitle: "AI Scan & Implementation",
        hero_title: "AI that earns its place in your business",
        hero_description: "We start by finding where AI will really save you time or money, prove it on one process, and only then build it into the way you work.",
        back: "All services",
        steps_label: "How we work",
        steps_title: "From scan to running system in four steps",
        duration: "Time",
        deliverable: "You get",
        steps: [
            { name: "Scan", duration: "About a week", text: "We talk to the people who do the work, map your processes and look at the tools and data you already have.", deliverable: "A ranked shortlist of use cases with expected time saved, risks and a clear go or no-go." },
            { name: "Pilot", duration: "Two to four weeks", text: "We build the single most promising use case, small but real, and measure it against the baseline from the scan.", deliverable: "A working pilot, measured results and a decision on whether to scale it." },
            { name: "Implement", duration: "Depends on scope", text: "We connect it to your systems, add checks and fallbacks, and train the people who will use it.", deliverable: "A production system, documentation and a trained team." },
            { name: "Run", duration: "Ongoing, optional", text: "We monitor quality, cost and usage, and review the results with you every month. You can take over at any time.", deliverable: "A monthly review and a short list of improvements." }
        ],
        principles_label: "Principles",
        principles_title: "How we keep AI honest",
        principles: [
            { title: "Problem first", text: "We start from a task that costs you time or money, not from a model or a trend." },
            { title: "A human stays in the loop", text: "AI drafts and suggests; people approve anything that matters." },
            { title: "Checked against your facts", text: "Outputs are verified against your own data, the way Job Scout checks every claim in a CV." }
        ],
        fit_title: "The scan is also a good place to stop",
        fit_text: "If AI is not worth it for you yet, the scan tells you so, and you keep the report either way. No obligation to build with us.",
        cta_title: "Start with a scan",
        cta_text: "Tell us about your business and we will agree the scope of a scan with you. First consultation is always free.",
        cta_button: "Book a free consultation"
    },

    portfolio: {
        hero_subtitle: 'Portfolio',
        hero_title: 'Our Work',
        hero_description: 'See the platforms we have built and run: an AI prompt generator for entrepreneurs, an airport wayfinder, a job search assistant and a business monitoring tool.',
        
        cta_text: 'Let\'s discuss how we can create a smart solution for your business or community.',
        
        wip: {
            label: 'In the works',
            title: 'What we are working on',
            subtitle: 'New platforms currently taking shape. Early versions are already live.',
            status: 'In development',
            title_item: 'MyCanopy',
            tagline: 'Property listings across Uganda, on a map',
            description: 'MyCanopy helps people find properties for rent and sale across Uganda. Browse listings on an interactive map, narrow them down by district, city, price and number of bedrooms, and filter by apartments, houses, land or commercial space. It is available in English and Luganda, and we are growing the listings as we go.',
            features: [
                'Quick map search across Uganda',
                'Filters for location, price, bedrooms and property type',
                'Rent and sale listings in English and Luganda'
            ],
            tags: ['Property', 'Maps', 'Uganda'],
            flowline: {
                title_item: 'Flowline',
                tagline: 'Build the conversations people have on their phones',
                description: 'Flowline lets an organization design the short conversations people have on a basic phone: menus, questions and replies, shown over USSD. Build a flow step by step, try it in a phone preview before it goes live, and read the answers afterwards in the dashboard or through an API. Each organization has its own team and settings.',
                features: [
                    'A visual builder for menus, questions and replies',
                    'A phone preview to test a flow before it goes live',
                    'Results in the dashboard and through an API'
                ],
                tags: ['USSD', 'Flows', 'Africa']
            }
        },

        // Portfolio items
        items: {
            prompt_tool: {
                title: 'Prompt a Tool',
                tagline: 'Turn an app idea into ready-to-use AI prompts',
                description: 'Describe your app idea in plain language, choose a platform (web, iOS, Android or both) and Prompt a Tool generates tailored prompts, roles, agents and skills for your application. It lets non-technical entrepreneurs start building without having to learn how to write prompts.',
                features: [
                    'Guided questions instead of a blank page',
                    'Prompts, roles, agents and skills for your specific app',
                    'Available in 10 languages, including Luganda and Swahili'
                ],
                tags: ['AI', 'Prompts', 'Entrepreneurs']
            },
            job_scout: {
                title: 'Job Scout',
                tagline: 'A job search assistant that only claims what is true',
                description: 'Job Scout searches job boards for roles that fit your preferences, scores each posting against your profile and writes a tailored CV and cover letter for the ones you pick. Every statement in a generated document is checked against a ledger of facts about you, so nothing is made up.',
                features: [
                    'Searches job boards and scores each match against your profile',
                    'Tailored CVs and cover letters for the roles you choose',
                    'Every claim in a document is checked against your own facts'
                ],
                tags: ['AI', 'Jobs', 'Automation']
            },
            lore: {
                title: 'Lore',
                tagline: 'A tool to manage and view your company\'s own processes',
                description: 'Lore is a tool to manage and view a company\'s own processes. It keeps procedures, tasks and deadlines in one place, watches what those processes depend on and tells you the moment one of them fails. It is modular and tailored: our own setup monitors websites and servers, tracks certificate and domain expiry, sends Telegram alerts and keeps tasks, deploys and a knowledge base alongside. A shop, a school or a farm would get a different mix, built around what matters to them. It also holds our hours, invoices and bookkeeping, and we can work with all of that from Claude.',
                features: [
                    'Checks, alerts and tools chosen per business, not a fixed product',
                    'Incidents, post-mortems and optional public status pages',
                    'Hours, invoices and bookkeeping, also from a Claude chat'
                ],
                tags: ['Monitoring', 'Tailored', 'Laravel']
            },
            crowded_airport: {
                title: 'Crowded Airport',
                tagline: 'Find your way on any airport in the world',
                description: 'Never get lost at the airport again. Pick any airport on an interactive world map, tap "Where am I?" and get your bearings, so you can find your way around before you are rushing for a gate.',
                features: [
                    'Choose from airports around the world',
                    'A simple "Where am I?" button to get your bearings',
                    'Built on open OpenStreetMap data'
                ],
                tags: ['Travel', 'Maps', 'Navigation']
            }
        }
    },
    
    // Contact Page
    contact: {
        hero_subtitle: 'Contact',
        hero_title: 'Get in Touch',
        hero_description: 'Ready to transform your business with smart software? Let\'s start the conversation. We offer a free consultation to discuss your needs.',
        
        form_title: 'Contact Form',
        form_description: 'Fill out the form below and we\'ll get back to you within 24 hours.',
        
        connect_title: 'Connect',
        
        success_message: 'Thank you! We will get back to you within 24 hours.'
    },
    
    card: {
        subtitle: "Business card",
        role: "Founder and software developer",
        intro: "Custom software, automation, mobile money and AI connected to your own systems.",
        add_contact: "Add to contacts",
        call: "Call",
        work: "See our work",
        qr_title: "Scan to save my contact",
        qr_hint: "Point your phone camera at the code to open my business card.",
        qr_alt: "QR code that opens verbeek.ug/card",
        qr_download: "Download QR code (SVG)",
        open: "Open the card"
    },

    // Form fields
    form: {
        name: 'Full Name',
        email: 'Email',
        phone: 'Phone',
        message: 'Message',
        required: 'This field is required',
        valid_email: 'Please enter a valid email',
        send: 'Send Message',
        sending: 'Sending...',
        error_sending: 'Error sending message. Please try again.'
    },
    
    // Contact info
    contact_info: {
        email: 'Email',
        whatsapp: 'WhatsApp',
        linkedin: 'LinkedIn',
        github: 'GitHub'
    },
    
    // Blog Page
    blog: {
        hero_subtitle: 'Blog',
        hero_title: 'Insights & Resources',
        hero_description: 'Actionable insights and tips to help businesses leverage technology for growth and success.',
        
        available_articles: 'Available Articles',
        view_all: 'View All Articles',
        read_more: 'Read more',
        article_not_found: 'Article Not Found',
        article_not_found_message: 'This article doesn\'t exist or the URL may be incorrect. Please check the URL or browse our available articles.',
        back_to_blog: 'Back to Blog',
        available_articles_description: 'Browse through our collection of articles covering software development, business solutions, and technology insights.',
        
        cta: {
            label: 'Stay Updated',
            title: 'Want more insights?',
            cta_text: 'Subscribe to our newsletter for regular updates on technology trends and business solutions.',
            subscribe: 'Subscribe'
        },
        
        categories: {
            warehouse_management: 'Warehouse Management',
            business_integration: 'Business Integration',
            technology: 'Technology',
            business_solutions: 'Business Solutions',
            user_experience: 'User Experience',
            business: 'Business'
        },
        
        posts: {
            wms_signs: {
                title: '5 Signs Your Farm Needs a Warehouse Management System',
                excerpt: 'Are you losing money due to poor inventory tracking? Discover the warning signs and how a WMS can help your farm reduce waste and increase profits.'
            },
            business_integration: {
                title: 'How System Integration Can Transform Your Business',
                excerpt: 'Explore the benefits of connecting your systems and tools for better efficiency.'
            },
            modern_apps: {
                title: 'The Future of Business Applications',
                excerpt: 'Discover why modern web applications are becoming essential for scalable business growth.'
            },
            smart_software: {
                title: 'Why Smart Software is Perfect for Businesses',
                excerpt: 'Learn how smart business applications can help your company grow.'
            },
            ux_design: {
                title: 'Building User-Friendly Business Applications',
                excerpt: 'A guide to creating intuitive interfaces for your business applications.'
            },
            software_roi: {
                title: 'The ROI of Smart Software: Is It Worth It?',
                excerpt: 'Understanding the return on investment for smart software development for your business.'
            }
        }
    },
    
    // Footer
    footer: {
        tagline: 'Smart Software for Smart Businesses',
        copyright: 'All rights reserved.'
    },
    
    // Text inside the decorative portfolio mock-ups
    visuals: {
        rent: 'Rent',
        sale: 'Sale',
        land: 'Land',
        job: {
            tagline: 'Finds jobs that fit you, writes the CV',
            found: 'Jobs found for you',
            match: 'Match',
            cv: 'Tailored CV',
            verified: 'Every claim verified',
            r1: 'Backend developer',
            r2: 'Full-stack engineer',
            r3: 'Laravel developer'
        },
        lore: {
            tagline: 'Built around your business',
            pick: 'Pick what you need',
            uptime: 'Uptime checks',
            stock: 'Stock levels',
            payments: 'Payments',
            renewals: 'Renewals',
            deliveries: 'Deliveries',
            status: 'Status page',
            setup: 'Your setup, your alerts',
            tailored: 'Tailored per business'
        }
    },

    // Language names (each in its own language)
    languages: {
        en: 'English',
        fr: 'Français',
        es: 'Español',
        pt: 'Português'
    }
}
