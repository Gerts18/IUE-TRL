// El servidor, aqui se define el puerto y se inicia el servidor    

// Server.js

const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const cors = require('cors');

const fs = require('fs');
const https = require('https');
const { createProxyMiddleware } = require('http-proxy-middleware');

const SwaggerSpecificationIUETRL = require('../Swagger/Swaggerspecificationiuetrl');
const ApiGeografia = require('../Presentation/ApiGeografia');
const ApiOrganizacion = require('../Presentation/ApiOrganizacion');
const ApiNivelTLR = require('../Presentation/ApiNivelTLR'); // <-- agregar esta línea

var app = express();

app.use(cors());

app.use(bodyParser.json());

app.use('/api-doc', swaggerUi.serve, swaggerUi.setup(SwaggerSpecificationIUETRL));

app.use(ApiGeografia, ApiOrganizacion, ApiNivelTLR); // <-- agregar ApiNivelTLR aquí

app.use(ApiOrganizacion);

const PORT = process.env.PORT || 8067;

app.listen(PORT, () => {
	console.log(``);
	console.log(`----------------------------------------------------------------------------------------------------------------------`);
	console.log(``);	
    console.log(`Server running on port ${PORT}`);
	console.log(`Swagger docs available at http://localhost:${PORT}/api-doc`);
	console.log(``);
	console.log(`----------------------------------------------------------------------------------------------------------------------`);
	console.log(``);
	
});

