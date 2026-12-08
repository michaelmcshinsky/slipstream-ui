import { createTestConfig } from '@slipstream-ui/vitest-config';

export default createTestConfig({
  setupFiles: [],
  // Node-only package: no DOM needed for registry/validator tests.
  test: { environment: 'node' },
});
