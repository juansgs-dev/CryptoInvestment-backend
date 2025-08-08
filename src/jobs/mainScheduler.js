import cron from 'node-cron';
import { updateCryptosFromAPI } from '../app/services/coinUpdaterService.js';

const runScheduler = (io) => {
  //'0 */6 * * *' cada 6 horas
  //'0 * * * *' cada hora
  cron.schedule('0 * * * *', async () => {
    console.log('Actualizando monedas...');
    await updateCryptosFromAPI();
    io.emit('UpdatedCryptos');
  });
};

export default runScheduler;
