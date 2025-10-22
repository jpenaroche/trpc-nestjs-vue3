import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './modules/app/app.module';
import { TrpcModule } from './modules/trpc/trpc.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Enable CORS
  app.enableCors({
    origin: 'http://localhost:3000', // frontend URL
    credentials: true, // allow cookies if needed
  });

  TrpcModule.createTrpcMiddleware(app);
  await app.listen(4000);
}
bootstrap();
