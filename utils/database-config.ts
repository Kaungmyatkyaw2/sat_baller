const LOCAL_DATABASE_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

export function createPostgresConfig(connectionString: string) {
  const hostname = new URL(connectionString).hostname;

  return {
    connectionString,
    ...(LOCAL_DATABASE_HOSTS.has(hostname) ? {} : { ssl: true as const }),
  };
}
