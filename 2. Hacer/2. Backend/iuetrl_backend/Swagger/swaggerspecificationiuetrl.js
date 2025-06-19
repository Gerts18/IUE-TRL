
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
    apis: ['../Presentation/*.js'], 
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
