import { TRPCRootObject } from '@trpc/server';
import { z } from 'zod';
import { TrpcContext } from '../trpc/trpc.types';

export const router = (t: TRPCRootObject<TrpcContext, any, any>) =>
  t.router({
    getUser: t.procedure
      .input(z.object({ id: z.number() }))
      .query(({ ctx, input }) => {
        return ctx.services.user.findById(input.id);
      }),

    createUser: t.procedure
      .input(z.object({ name: z.string().min(3) }))
      .mutation(({ ctx, input }) => {
        return ctx.services.user.create(input.name);
      }),
  });

export type UserRouter = ReturnType<typeof router>;
