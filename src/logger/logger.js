import winston from 'winston';

// Definimos niveles de log personalizados
const customLevels = {
  levels: {
    fatal: 0,
    error: 1,
    warning: 2,
    info: 3,
    http: 4,
    debug: 5,
  },
  colors: {
    fatal: 'red',
    error: 'magenta',
    warning: 'yellow',
    info: 'blue',
    http: 'green',
    debug: 'white',
  },
};

// Agregamos colores a winston
winston.addColors(customLevels.colors);

// Creamos el logger
const logger = winston.createLogger({
  levels: customLevels.levels,
  transports: [
    // Logs en consola (desarrollo)
    new winston.transports.Console({
      level: 'debug',
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      ),
    }),
    // Logs de error en archivo
    new winston.transports.File({
      filename: 'errors.log',
      level: 'error',
    }),
  ],
});

export default logger;

//este archivo centraliza toda la configuración del logging