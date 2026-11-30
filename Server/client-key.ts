import { timingSafeEqual } from 'node:crypto';

import type { RequestHandler } from 'express';

const HEADER = 'x-client-key';

export const check = (key: string): RequestHandler => {
  const expected = Buffer.from(key);

  return (request, response, next) => {
    const given = Buffer.from(request.get(HEADER) ?? '');

    if (given.length === expected.length && timingSafeEqual(given, expected)) {
      next();

      return;
    }

    response
      .status(401)
      .set('Cache-Control', 'no-store')
      .json({ error: 'Unauthorized' });
  };
};
