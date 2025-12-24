const express = require('express');
const client = require('prom-client');
const app = express();
const PORT = 3000;

// Create a Registry to register the metrics
const register = new client.Registry();

// Add a default label which is added to all metrics
client.collectDefaultMetrics({ register });

// Create a custom counter metric
const httpRequestCounter = new client.Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code']
});
register.registerMetric(httpRequestCounter);

app.get('/', (req, res) => {
  // Increment counter
  httpRequestCounter.inc({ method: 'GET', route: '/', status_code: 200 });
  res.send('Hello from Kubernetes! Go to /metrics to see Prometheus data.');
});

// Expose metrics endpoint for Prometheus to scrape
app.get('/metrics', async (req, res) => {
  res.setHeader('Content-Type', register.contentType);
  res.send(await register.metrics());
});

app.listen(PORT, () => {
  console.log(`Node microservice running on port ${PORT}`);
});
