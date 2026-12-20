const { LambdaClient } = require("@aws-sdk/client-lambda");

const lambda = new LambdaClient({
    region: process.env.AWS_REGION || "ap-south-1"
});

module.exports = lambda;