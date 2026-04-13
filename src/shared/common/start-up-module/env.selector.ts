export function getEnvFilePath(): string {
  const nodeEnv = process.env.NODE_ENV;

  switch (nodeEnv) {
    case 'development':
      return '.env.development';
    case 'production':
      return '.env.production';
    case 'test':
      return '.env.test';
    default:
      return '.env';
  }
}
