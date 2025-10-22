import { Module, OnModuleInit } from '@nestjs/common';
import { NestExpressApplication } from '@nestjs/platform-express';
import * as trpcExpress from '@trpc/server/adapters/express';
import { UserService } from '../user/user.service';
import { appRouter } from './trpc.router';

@Module({})
export class TrpcModule implements OnModuleInit {
  onModuleInit() {}

  static createTrpcMiddleware(app: NestExpressApplication) {
    const userService = app.get<UserService>(UserService); // <-- fetch from Nest DI container

    app.use(
      '/trpc',
      trpcExpress.createExpressMiddleware({
        router: appRouter,
        createContext: ({ req, res }) => ({
          req,
          res,
          services: {
            user: userService,
          },
        }),
      }),
    );
  }
}
