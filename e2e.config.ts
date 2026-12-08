import { defineEngine } from 'e2e/engine';

// An engine that opens nothing: the bug is in option parsing, and the tests never read the screen.
export default {
  targets: [
    {
      name: 'none',
      engine: defineEngine({
        name: 'none',
        version: '1',
        spiVersion: 1,
        platform: 'custom',
        observe: async () => {
          throw new Error('these tests never read the screen');
        },
      }),
    },
  ],
  cache: 'off',
};
