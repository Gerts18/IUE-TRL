
// swaggerspecificationiuetrl.js

const swaggerJSDoc = require('swagger-jsdoc');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'IUE TRL',
            version: '1.0.0',
            description: 'Backend IUE TRL Project'
        }
    },
    apis: ['../Presentation/Geografia/*.js', '../Presentation/Organizacion/*.js','../Presentation/Investigacion/*.js', '../Presentation/Infraestructura/*.js', '../Presentation/Seguridad/*.js', '../Presentation/Usuario/*.js'], 
};

const swaggerSpec = swaggerJSDoc(options);


module.exports = swaggerSpec;
