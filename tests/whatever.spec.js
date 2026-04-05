import { test } from '@playwright/test';
import { customTest } from '../customFixes/baseTest.js';

test.describe('customTest', () => {
  test('should pass', customTest);
});
