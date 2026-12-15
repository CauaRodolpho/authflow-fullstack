import { Prisma } from '@prisma/client';

export function isDatabaseUnavailable(error) {
  return error instanceof Prisma.PrismaClientInitializationError ||
    ['P1000', 'P1001', 'P1002', 'P1008', 'P1017', 'P2024'].includes(error?.code) ||
    (error?.code === 'P2010' && /Server selection timeout|No available servers|Connection refused|ECONNREFUSED|DNS resolution/i.test(error.meta?.message ?? ''));
}

export async function checkDatabase(prisma, timeoutMs = 3000) {
  let timer;
  try {
    await Promise.race([
      prisma.$runCommandRaw({ ping: 1 }),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error('Database readiness timeout')), timeoutMs);
        timer.unref?.();
      }),
    ]);
    return true;
  } catch { return false; }
  finally { clearTimeout(timer); }
}
