import { Router } from 'express';
import logger from '../logger/logger.js';

const router = Router();

router.get('/loggerTest', (req, res) => {
  logger.debug('Esto es un log DEBUG');
  logger.http('Esto es un log HTTP');
  logger.info('Esto es un log INFO');
  logger.warning('Esto es un log WARNING');
  logger.error('Esto es un log ERROR');
  logger.fatal('Esto es un log FATAL');

  res.send('Logs generados correctamente. Revisar consola y archivo errors.log');
});

export default router;
