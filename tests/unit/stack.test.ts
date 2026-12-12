import { createRequire } from 'node:module';
import { expect, test } from 'vitest';

const resolve = createRequire(import.meta.url).resolve;

test.each(['ScrollTrigger', 'SplitText', 'DrawSVGPlugin'])(
  'GSAP incluye el módulo oficial %s',
  (plugin) => {
    expect(() => resolve(`gsap/${plugin}`)).not.toThrow();
  },
);
