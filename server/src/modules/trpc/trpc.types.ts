// src/trpc/context.ts
import type { UserService } from '../user/user.service';

export interface TrpcContext {
  req: any;
  res: any;
  services: {
    user: UserService;
  };
}
