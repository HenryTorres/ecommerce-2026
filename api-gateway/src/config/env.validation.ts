import Joi from 'joi';
import 'dotenv/config';

interface IEnvConfig {
  HOST: string;
  PORT: number;

  NATS_SERVERS: string[];
}

export const envSchema = Joi.object<IEnvConfig>({
  HOST: Joi.string().default('localhost'),
  PORT: Joi.number().integer().min(3000).max(65535).default(3000),

  NATS_SERVERS: Joi.array().items(Joi.string()).required(),
}).unknown(true);

const { error, value } = envSchema.validate({
  ...process.env,
  NATS_SERVERS: process.env.NATS_SERVERS?.split(','),
}) as {
  error: Joi.ValidationError | undefined;
  value: IEnvConfig;
};

if (error)
  throw new Error(`Error de validación de variables de entorno: ${error}`);

export const envConfig = value;
