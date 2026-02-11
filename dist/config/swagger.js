"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.swaggerSpec = void 0;
const swagger_jsdoc_1 = __importDefault(require("swagger-jsdoc"));
const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Todo API',
            version: '1.0.0',
            description: 'API REST pour gérer une liste de tâches (Todo List)',
            contact: {
                name: 'Ryan',
                email: 'votre-email@example.com',
            },
        },
        servers: [
            {
                url: process.env.BASE_URL || 'http://localhost:5000',
                description: 'Serveur API',
            },
        ],
        tags: [
            {
                name: 'Todos',
                description: 'Gestion des tâches',
            },
        ],
        components: {
            schemas: {
                Todo: {
                    type: 'object',
                    required: ['text', 'priority', 'completed'],
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'ID unique généré par MongoDB',
                            example: '698ad7433493d72e594985d3',
                        },
                        text: {
                            type: 'string',
                            description: 'Texte de la tâche',
                            example: 'Acheter du pain',
                        },
                        priority: {
                            type: 'string',
                            enum: ['Urgente', 'Moyenne', 'Basse'],
                            description: 'Niveau de priorité',
                            example: 'Moyenne',
                        },
                        completed: {
                            type: 'boolean',
                            description: 'Indique si la tâche est terminée',
                            example: false,
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Date de création',
                            example: '2026-02-10T18:30:00.000Z',
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Date de dernière modification',
                            example: '2026-02-10T18:30:00.000Z',
                        },
                    },
                },
                CreateTodoInput: {
                    type: 'object',
                    required: ['text'],
                    properties: {
                        text: {
                            type: 'string',
                            description: 'Texte de la tâche',
                            example: 'Acheter du lait',
                        },
                        priority: {
                            type: 'string',
                            enum: ['Urgente', 'Moyenne', 'Basse'],
                            description: 'Niveau de priorité (par défaut: Moyenne)',
                            example: 'Urgente',
                        },
                    },
                },
                UpdateTodoInput: {
                    type: 'object',
                    properties: {
                        text: {
                            type: 'string',
                            description: 'Nouveau texte de la tâche',
                            example: 'Acheter du pain et du beurre',
                        },
                        priority: {
                            type: 'string',
                            enum: ['Urgente', 'Moyenne', 'Basse'],
                            description: 'Nouvelle priorité',
                            example: 'Basse',
                        },
                        completed: {
                            type: 'boolean',
                            description: 'Nouveau statut',
                            example: true,
                        },
                    },
                },
                Error: {
                    type: 'object',
                    properties: {
                        message: {
                            type: 'string',
                            example: 'Le texte est obligatoire',
                        },
                        error: {
                            type: 'string',
                            example: 'Détails de l\'erreur',
                        },
                    },
                },
            },
        },
    },
    apis: ['./dist/routes/*.js'],
};
exports.swaggerSpec = (0, swagger_jsdoc_1.default)(options);
