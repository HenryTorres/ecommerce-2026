import Joi from 'joi';
import 'dotenv/config';

interface IEnvConfig {
  HOST: string;
  PORT: number;
  PRODUCTS_MS_HOST: string;
  PRODUCTS_MS_PORT: number;
  CATEGORIES_MS_HOST: string;
  CATEGORIES_MS_PORT: number;
}

export const envSchema = Joi.object<IEnvConfig>({
  HOST: Joi.string().default('localhost'),
  PORT: Joi.number().integer().min(3000).max(65535).default(3000),
  PRODUCTS_MS_HOST: Joi.string().default('localhost'),
  PRODUCTS_MS_PORT: Joi.number().integer().min(3000).max(65535).default(3001),
  CATEGORIES_MS_HOST: Joi.string().default('localhost'),
  CATEGORIES_MS_PORT: Joi.number().integer().min(3000).max(65535).default(3002),
}).unknown(true);

const { error, value } = envSchema.validate(process.env) as {
  error: Joi.ValidationError | undefined;
  value: IEnvConfig;
};

if (error)
  throw new Error(`Error de validación de variables de entorno: ${error}`);

export const envConfig = value;
