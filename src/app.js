import express from 'express';
import winston from 'winston';

const app = express();
const PORT = 8080;

//Winston
const logger = winston.createLogger({
  levels: {
    fatal: 0,
    error: 1,
    warning: 2,
    info: 3,
    http: 4,
    debug: 5
  },
  transports: [
    new winston.transports.Console({
      level: 'debug'
    }),
    new winston.transports.File({
      filename: 'errors.log',
      level: 'error'
    })
  ]
});

// Middleware
app.use(express.json());

// Endpoint
app.get('/loggerTest', (req, res) => {
  logger.debug('Log DEBUG');
  logger.http('Log HTTP');
  logger.info('Log INFO');
  logger.warning('Log WARNING');
  logger.error('Log ERROR');
  logger.fatal('Log FATAL');

  res.send('Logs generados');
});

// Server
app.listen(PORT, () => {
  console.log(`Servidor escuchando en puerto ${PORT}`);
});
