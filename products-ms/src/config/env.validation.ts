import Joi from 'joi';
import 'dotenv/config';

interface IEnvConfig {
  HOST: string;
  PORT: number;
  NODE_ENV: string;
  DATABASE_URL: string;

  CATEGORIES_MS_HOST: string;
  CATEGORIES_MS_PORT: number;
}

export const envSchema = Joi.object<IEnvConfig>({
  HOST: Joi.string().default('localhost'),
  PORT: Joi.number().integer().min(3000).max(65535).default(3000),
  NODE_ENV: Joi.string().required().default('development'),
  DATABASE_URL: Joi.string().required(),

  CATEGORIES_MS_HOST: Joi.string().required(),
  CATEGORIES_MS_PORT: Joi.number().required(),
}).unknown(true);

const { error, value } = envSchema.validate(process.env) as {
  error: Joi.ValidationError | undefined;
  value: IEnvConfig;
};

if (error)
  throw new Error(`Error de validación de variables de entorno: ${error}`);

export const envConfig = value;
