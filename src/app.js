import Fastify from 'fastify';
import cors from '@fastify/cors';
import { envs } from './config/index.js';
import { Server as SocketIOServer } from 'socket.io';
import getVersion from './routes/version.js';
import authenticateDatabase from './shared/functions/authenticateDataBase.js';
import runScheduler from './jobs/mainScheduler.js';
import coinMarketRouter from './routes/coinMarketRouter.js';


const initializeApp = async () => {
  const fastify = Fastify({
    logger: false,
  });

  await fastify.register(cors, {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  fastify.register(getVersion, { prefix: '/' });
  fastify.register(coinMarketRouter, { prefix: '/crypto' });

  await authenticateDatabase();

    const io = new SocketIOServer(fastify.server, {
    cors: { origin: "*" },
  });

  io.on('connection', (socket) => {
    console.log('Cliente conectado por socket:', socket.id);
  });

  runScheduler(io);

  await fastify.listen({ port: envs.PORT, host: envs.HOST });
};

initializeApp();
