
const { DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_CA_CERT } = process.env;

export const connectionOptions = {
  host: DB_HOST,
  port: Number(DB_PORT),
  user: DB_USER,
  password: DB_PASSWORD,

  ssl: DB_CA_CERT
    ? {
        ca: Buffer.from(DB_CA_CERT, 'base64').toString('utf8'),
        minVersion: 'TLSv1.2',
      }
    : undefined,

  allowPublicKeyRetrieval: ['localhost', '127.0.0.1', '::1'].includes(DB_HOST),
};

