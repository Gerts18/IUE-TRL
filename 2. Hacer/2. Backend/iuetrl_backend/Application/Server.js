
// Server.js

const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const cors = require('cors');
const SwaggerSpecificationIUETRL = require('../Swagger/swaggerspecificationiuetrl');

const ApiGeografia = require('../Presentation/ApiGeografia');
const ApiParticipante= require('../Presentation/ApiParticipante');

var app = express();

app.use(cors());

app.use(bodyParser.json());

app.use('/api-doc', swaggerUi.serve, swaggerUi.setup(SwaggerSpecificationIUETRL));

app.use(ApiGeografia);
app.use(ApiParticipante);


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

