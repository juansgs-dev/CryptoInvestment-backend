import cron from 'node-cron';
import { updateCryptosFromAPI } from '../app/services/coinUpdaterService.js';

const runScheduler = () => {
  //'0 */6 * * *' cada 6 horas
  //'0 * * * *' cada hora
  cron.schedule('0 * * * *', () => {
    console.log('Actualizando monedas...');
    updateCryptosFromAPI();
  });
};

export default runScheduler;
