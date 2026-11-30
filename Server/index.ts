import * as environment from './environment';

import appRoot from 'app-root-path';
import express from 'express';

import * as clientKey from './client-key';
import { precompressed } from './precompressed';

const DIST = appRoot.resolve('Design/dist');
// No CORS: browsers never call this server. The host proxies to it same-origin.

const app = express();

app.use(clientKey.check(environment.KICL_CLIENT_KEY));

app.get('/health', (_request, response) => {
  response.status(200).json({ status: 'ok' });
});

// Module Federation hosts look for @mf-types.zip by default.
app.get('/client/@mf-types.zip', (_request, response) => {
  response.sendFile(`${DIST}/types.zip`);
});

app.use(
  '/client',
  precompressed(DIST),
  express.static(DIST, {
    setHeaders(response, path) {
      // The entry keeps its name across releases, so it is checked every time.
      // The files under assets are content-hashed.
      response.setHeader(
        'Cache-Control',
        path.includes('/assets/')
          ? 'public, max-age=31536000, immutable'
          : 'no-cache'
      );
    },
  })
);

app.listen(environment.PORT, () => {
  console.log(
    `Design system on http://localhost:${environment.PORT}/client/remoteEntry.js`
  );
});
