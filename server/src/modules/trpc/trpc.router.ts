import { initTRPC } from '@trpc/server';
import { router as userRouter } from '../user/user.router';
import { TrpcContext } from './trpc.types';

const t = initTRPC.context<TrpcContext>().create();

export const appRouter = t.router({
  user: userRouter(t),
});

export type AppRouter = typeof appRouter;
