const express = require("express");
const bodyParser = require("body-parser");
const morgan = require("morgan");
const customerRoutes = require("./routes/customers.routes.js");
// const healthRoutes = require("./routes/health.routes.js");
const { apiRateLimiter } = require("./middlewares/rateLimite.js");
const { errorHandler } = require("./middlewares/errorHandler.js");

const app = express();

app.use(bodyParser.json());
app.use(morgan("dev"));


app.use(apiRateLimiter);

app.use("/customer", customerRoutes);
// app.use("/health", healthRoutes);

app.use(errorHandler);

module.exports = app;
