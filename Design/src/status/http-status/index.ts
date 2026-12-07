import { Status204 } from './status-204';
import { Status401 } from './status-401';
import { Status403 } from './status-403';
import { Status404 } from './status-404';
import { Status410 } from './status-410';
import { Status429 } from './status-429';
import { Status500 } from './status-500';
import { Status503 } from './status-503';

const HttpStatus = {
  204: Status204,
  403: Status403,
  404: Status404,
  410: Status410,
  429: Status429,
  500: Status500,
  503: Status503,
} as const;

export {
  Status204,
  Status401,
  Status403,
  Status404,
  Status410,
  Status429,
  Status500,
  Status503,
  HttpStatus,
};
