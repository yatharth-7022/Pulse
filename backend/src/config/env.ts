import 'dotenv/config';

const NODE_ENVS = ['development', 'test', 'production'] as const;
type NodeEnv = (typeof NODE_ENVS)[number];

export interface Env {
  nodeEnv: NodeEnv;
  port: number;
  corsOrigins: string[];
  databaseUrl: string;
}

function parseNodeEnv(value: string | undefined): NodeEnv {
  const nodeEnv = value ?? 'development';
  if (!(NODE_ENVS as readonly string[]).includes(nodeEnv)) {
    throw new Error(
      `Invalid NODE_ENV "${nodeEnv}". Expected one of: ${NODE_ENVS.join(', ')}`,
    );
  }
  return nodeEnv as NodeEnv;
}

function parsePort(value: string | undefined): number {
  const raw = value ?? '4000';
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`Invalid PORT "${raw}". Expected an integer between 1 and 65535`);
  }
  return port;
}

function parseDatabaseUrl(value: string | undefined): string {
  if (!value?.trim()) {
    throw new Error('Missing required env var DATABASE_URL');
  }
  // Never echo the value: it contains credentials.
  let protocol: string;
  try {
    protocol = new URL(value).protocol;
  } catch {
    throw new Error('Invalid DATABASE_URL. Expected a PostgreSQL connection string');
  }
  if (protocol !== 'postgresql:' && protocol !== 'postgres:') {
    throw new Error('Invalid DATABASE_URL. Expected a postgresql:// connection string');
  }
  return value;
}

function parseList(value: string | undefined, fallback: string): string[] {
  return (value ?? fallback)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export const env: Env = {
  nodeEnv: parseNodeEnv(process.env.NODE_ENV),
  port: parsePort(process.env.PORT),
  corsOrigins: parseList(process.env.CORS_ORIGIN, 'http://localhost:5173'),
  databaseUrl: parseDatabaseUrl(process.env.DATABASE_URL),
};
