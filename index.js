import 'dotenv/config'
import Fastify from 'fastify'
import fastifyStatic from '@fastify/static'
import path from 'path'
import { authRoutes } from './auth.route.js'
import { fileURLToPath } from 'url'
import {apiRoutes} from './route.js'


const fastify = Fastify({
  logger: true
})

fastify.register(fastifyStatic, {
    root: path.resolve('public')
});
fastify.register(authRoutes);
fastify.register(apiRoutes, { prefix: '/api' });

fastify.listen({ port: process.env.PORT }, function (err, address) {
  if (err) {
    fastify.log.error(err)
    process.exit(1)
  }
})

