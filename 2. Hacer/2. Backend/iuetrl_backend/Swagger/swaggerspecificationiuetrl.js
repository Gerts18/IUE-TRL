// swaggerspecificationiuetrl.js

const path = require('path');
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
    apis: [
        path.join(__dirname, '../Presentation/**/*.js'),
        path.join(__dirname, '../Presentation/*.js')
    ], 
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
