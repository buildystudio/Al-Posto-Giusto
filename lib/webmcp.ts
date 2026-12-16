import type { WebMCPSchema } from '@/types/webmcp';

export const WEBMCP_SCHEMA: WebMCPSchema = {
  $schema: 'https://webmcp.org/schema/v1.json',
  name: 'Al Posto Giusto Lisboa Agentic Interface',
  description:
    'Interactive multilingual (PT/EN/IT/FR/ES/DE) Italian menu filtering, TheFork & WhatsApp table reservations, and marina group dining inquiry tools for Al Posto Giusto at Marina Parque das Nações, Lisbon.',
  tools: [
    {
      name: 'inquire_private_event',
      description:
        'Composes and validates a WhatsApp group dining inquiry (8 to 60 guests) for birthdays, corporate lunches, or marina aperitivo gatherings at Al Posto Giusto Lisboa.',
      endpoint: '#events',
      method: 'CLIENT_ACTION',
      requiresAuth: false,
      rateLimit: '60/min',
      parameters: {
        type: 'object',
        properties: {
          name: {
            type: 'string',
            description: 'Guest or organizer full name or company.',
          },
          occasion: {
            type: 'string',
            description: 'Group gathering type at Marina Parque das Nações.',
            enum: [
              'Marina Group Dinner',
              'Birthday Celebration',
              'Corporate Lunch',
              'Sunset Aperitivo',
            ],
          },
          guests: {
            type: 'integer',
            description: 'Estimated number of guests (8 to 60).',
            minimum: 8,
            maximum: 60,
          },
          preferredDate: {
            type: 'string',
            description: 'Optional preferred event date in YYYY-MM-DD format.',
            format: 'date',
          },
        },
        required: ['name', 'occasion', 'guests'],
      },
    },
    {
      name: 'search_digital_menu',
      description:
        'Filters the multilingual (PT/EN/IT/FR/ES/DE) menu across Artisan Pizzas, Pasta & Mains, Starters & Salads, Italian Desserts, Wines & Spritz, and Beers & Digestifs.',
      endpoint: '#menu',
      method: 'CLIENT_ACTION',
      requiresAuth: false,
      rateLimit: '120/min',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Keyword to search pizza, pasta, Italian dishes, wines, or prices.',
          },
        },
        required: ['query'],
      },
    },
    {
      name: 'open_table_reservation',
      description:
        'Opens a pre-filled WhatsApp reservation message to Al Posto Giusto (+351 913 975 217) or links directly to instant online booking on TheFork.',
      endpoint: 'https://wa.me/351913975217',
      method: 'GET',
      requiresAuth: false,
      rateLimit: '60/min',
      parameters: {
        type: 'object',
        properties: {
          message: {
            type: 'string',
            description: 'Optional custom reservation inquiry message.',
          },
        },
        required: [],
      },
    },
  ],
};
