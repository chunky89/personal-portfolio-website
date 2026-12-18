export const projectsData = [
    {
        id: 1,
        name: 'AI Lead Generation Platform',
        description: "Multi-tenant platform for LeadsPanther that runs prospecting, enrichment, outreach, and follow-up for service businesses. AI agents qualify leads over SMS and email, answer questions with RAG, and book calls on client calendars. CRM tools are exposed to agents through an MCP server, and services run event-driven on SQS, Lambda, and ECS Fargate.",
        tools: ['TypeScript', 'NestJS', 'Next.js', 'OpenAI API', 'LangChain', 'pgvector', 'MCP', 'AWS SQS', 'AWS Lambda', 'ECS Fargate', 'Terraform'],
        role: 'Lead Software Engineer',
        code: '',
        demo: '',
    },
    {
        id: 2,
        name: 'Content Operations Platform',
        description: "Content platform for an e-commerce client to manage product content, editorial review, and analytics in one app. An LLM drafts product descriptions and SEO metadata from catalog data, with an editor approval step. Celery pipelines sync Shopify and Google Analytics data into PostgreSQL.",
        tools: ['Python', 'FastAPI', 'Vue.js', 'Pinia', 'Celery', 'PostgreSQL', 'SQLAlchemy', 'Azure App Service', 'Docker'],
        role: 'Senior Software Engineer',
        code: '',
        demo: '',
    },
    {
        id: 3,
        name: 'Virtual Events Platform',
        description: "Virtual summit platform with registration, agendas, and speaker pages. Live chat, Q&A, and attendee presence run over WebSockets with Redis pub/sub. Includes Stripe checkout, social login, and REST and GraphQL APIs.",
        tools: ['React', 'Redux Toolkit', 'Material UI', 'Node.js', 'Express', 'GraphQL', 'MongoDB', 'Redis', 'AWS S3', 'CloudFront'],
        role: 'Software Engineer',
        code: '',
        demo: '',
    },
    {
        id: 4,
        name: 'Coffee Ordering App',
        description: "A mobile app for ordering coffee, built with React Native.",
        tools: ['React Native', 'JavaScript'],
        role: 'Developer',
        code: 'https://github.com/chunky89/GeoCofeeApp',
        demo: '',
    }
];


// Do not remove any property.
// Leave it blank instead as shown below

// {
//     id: 1,
//     name: '',
//     description: "",
//     tools: [],
//     role: '',
//     code: '',
//     demo: '',
// },
