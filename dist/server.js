"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const database_1 = require("./config/database");
const todoRoutes_1 = __importDefault(require("./routes/todoRoutes"));
const swagger_1 = require("./config/swagger");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 5000;
//Configuration du CORS
app.use((0, cors_1.default)({
    origin: [
        'http://localhost:5173',
        'https://todofrontend-1-u466.vercel.app/'
    ],
    credentials: true
}));
app.use(express_1.default.json());
//Connection a ma base de donné Mongo
(0, database_1.connectDB)();
//Routes pour les APIs
app.use('/api', todoRoutes_1.default);
// Documentation Swagger
app.use('/api-docs', swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.swaggerSpec, {
    customCss: '.swagger-ui .topbar { display: none }',
    customSiteTitle: 'Todo API Documentation',
}));
app.get('/', (req, res) => {
    res.send(`
    <h1> API Todo fonctionne !</h1>
    <p> Documentation Swagger : 
      <a href="/api-docs">/api-docs</a>
    </p>
  `);
});
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
    console.log(` Documentation Swagger : http://localhost:${PORT}/api-docs`);
});
