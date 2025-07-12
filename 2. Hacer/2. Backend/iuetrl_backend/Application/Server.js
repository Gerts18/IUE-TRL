// Server.js

// Cargar variables de ambiente
require('dotenv').config();

const express = require("express");
const bodyParser = require("body-parser");
const swaggerUi = require("swagger-ui-express");
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const cors = require("cors");

const fs = require('fs');
const https = require('https');
const path = require('path');
/* const { createProxyMiddleware } = require('http-proxy-middleware'); */

const SwaggerSpecificationIUETRL = require("../Swagger/swaggerspecificationiuetrl");

const ApiGeografia = require('../Presentation/Geografia/ApiGeografia');
const ApiOrganizacion = require('../Presentation/Organizacion/ApiOrganizacion');
const ApiInvestigacion = require('../Presentation/Investigacion/ApiInvestigacion');
const ApiNivelTLR = require('../Presentation/Nivel/ApiNivelTLR'); 
const ApiParticipante = require("../Presentation/Participante/ApiParticipante");
const ApiSecurity = require("../Presentation/Security/ApiSecurity");
const ApiTrazabilidad = require("../Presentation/Trazabilidad/ApiTrazabilidad");

var app = express();

app.use(express.json());
app.use(cookieParser()); 

app.use(cors({
  origin: [
    'https://localhost:5173',
    'https://127.0.0.1:5173',
    'https://localhost:3000' // por si cambias el puerto
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Cookie', 'X-Requested-With']
}));

app.use(bodyParser.json());

app.use(
  "/api-doc",
  swaggerUi.serve,
  swaggerUi.setup(SwaggerSpecificationIUETRL)
);

app.use(ApiGeografia, ApiOrganizacion, ApiInvestigacion, ApiNivelTLR, ApiParticipante, ApiSecurity, ApiTrazabilidad); 

const credentials = {
  key: fs.readFileSync(path.join(__dirname, '../Presentation/Certs/localhost-key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '../Presentation/Certs/localhost.pem')),
};

const PORT = process.env.PORT || 8067;

// Crear servidor HTTPS
https.createServer(credentials, app).listen(PORT, () => {
  console.log(``);
  console.log(`----------------------------------------------------------------------------------------------------------------------`);
  console.log(``);
  console.log(`Servidor corriendo en https://localhost:${PORT}`);
  console.log(`Swagger docs: https://localhost:${PORT}/api-doc`);
  console.log(``);
  console.log(`----------------------------------------------------------------------------------------------------------------------`);
});