import { registerAs } from '@nestjs/config';

export const secrets = registerAs('secrets', () => ({
  database: {
    connectionString: process.env.CONNECTION_STRING,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN,
  },
}));
