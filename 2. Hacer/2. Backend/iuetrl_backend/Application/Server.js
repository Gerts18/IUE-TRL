
// Server.js

const express = require("express");
const bodyParser = require("body-parser");
const swaggerUi = require("swagger-ui-express");
const cookieParser = require('cookie-parser');
const dotenv = require('dotenv');
const cors = require("cors");
const SwaggerSpecificationIUETRL = require("../Swagger/swaggerspecificationiuetrl");

/*const fs = require('fs');
const https = require('https');
const { createProxyMiddleware } = require('http-proxy-middleware');
*/

const ApiGeografia = require('../Presentation/Geografia/ApiGeografia');
const ApiOrganizacion = require('../Presentation/Organizacion/ApiOrganizacion');
const ApiInvestigacion = require('../Presentation/Investigacion/ApiInvestigacion');
const ApiNivelTLR = require('../Presentation/Nivel/ApiNivelTLR'); 
const ApiParticipante = require("../Presentation/Participante/ApiParticipante");
const ApiSecurity = require("../Presentation/Security/ApiSecurity");

var app = express();

app.use(express.json());
app.use(cookieParser()); 
app.use(cors());

app.use(bodyParser.json());

app.use(
  "/api-doc",
  swaggerUi.serve,
  swaggerUi.setup(SwaggerSpecificationIUETRL)
);


app.use(ApiGeografia, ApiOrganizacion, ApiInvestigacion, ApiNivelTLR, ApiParticipante, ApiSecurity); 


app.use(ApiOrganizacion);


app.use(ApiInvestigacion);

const PORT = process.env.PORT || 8067;

app.listen(PORT, () => {
  console.log(``);
  console.log(
    `----------------------------------------------------------------------------------------------------------------------`
  );
  console.log(``);
  console.log(`Server running on port ${PORT}`);
  console.log(`Swagger docs available at http://localhost:${PORT}/api-doc`);
  console.log(``);
  console.log(
    `----------------------------------------------------------------------------------------------------------------------`
  );
  console.log(``);
});
