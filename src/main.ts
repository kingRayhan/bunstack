import { AppModule } from './app.module';

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  const app = new AppModule();
  await app.initialize();

  Bun.serve({
    port: PORT,
    fetch: app.handleRequest.bind(app),
  });

  console.log(`🚀 Server is running on http://localhost:${PORT}`);
}

bootstrap().catch(console.error);

