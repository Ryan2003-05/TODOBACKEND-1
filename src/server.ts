import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerUi from 'swagger-ui-express';
import { connectDB } from './config/database';
import todoRoutes from './routes/todoRoutes';
import { swaggerSpec } from './config/swagger';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

//Configuration du CORS
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://todofrontend-1-u466.vercel.app/'
  ],
  credentials: true
}));

app.use(express.json());

//Connection a ma base de donné Mongo
connectDB();

//Routes pour les APIs
app.use('/api', todoRoutes);

// Documentation Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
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