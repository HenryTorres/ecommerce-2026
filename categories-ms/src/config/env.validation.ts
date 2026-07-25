import Joi from 'joi';
import 'dotenv/config';

interface IEnvConfig {
  NODE_ENV: string;
  DATABASE_URL: string;

  NATS_SERVERS: string[];
}

export const envSchema = Joi.object<IEnvConfig>({
  NODE_ENV: Joi.string().required().default('development'),
  DATABASE_URL: Joi.string().required(),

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
