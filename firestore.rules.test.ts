import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { validateReportPayload } from './src/utils/civicLogic';

const rulesText = fs.readFileSync('firestore.rules', 'utf8');

test('Dirty Dozen #1 & #2: firestore.rules blocks self-admin escalation and role tampering', () => {
  assert.match(rulesText, /incoming\(\)\.role == 'citizen'/);
  assert.match(rulesText, /incoming\(\)\.role == existing\(\)\.role/);
});

test('Dirty Dozen #3 & #11: PII isolation on users and strict userId scoping on notifications', () => {
  assert.match(rulesText, /match \/users\/\{userId\}[\s\S]*allow get: if isValidId\(userId\) && \(isOwner\(userId\) \|\| isAdmin\(\)\)/);
  assert.match(rulesText, /match \/notifications\/\{notificationId\}[\s\S]*allow list: if isSignedIn\(\) && \(resource\.data\.userId == request\.auth\.uid/);
});

test('Dirty Dozen #4, #5, #6, #7: Strict report validation, initial Submitted status, and immutable userId', () => {
  assert.match(rulesText, /incoming\(\)\.status == 'Submitted'/);
  assert.match(rulesText, /incoming\(\)\.userId == request\.auth\.uid/);
  assert.match(rulesText, /incoming\(\)\.userId == existing\(\)\.userId/);
  assert.match(rulesText, /data\.keys\(\)\.hasOnly\(/);
});

test('Dirty Dozen #8: Citizen supportCount increment requires atomic communitySupport doc', () => {
  assert.match(rulesText, /incoming\(\)\.supportCount == existing\(\)\.supportCount \+ 1/);
  assert.match(rulesText, /existsAfter\(\/databases\/\$\(database\)\/documents\/communitySupport\//);
});

test('Dirty Dozen #9: Path variable hardening and payload validator reject oversized or invalid IDs', () => {
  assert.match(rulesText, /function isValidId\(id\)/);
  const badPayload = validateReportPayload({
    reportId: 'invalid/path/id',
    userId: 'user-1',
    title: 'A'.repeat(200),
    description: 'Short',
  });
  assert.equal(badPayload.valid, false);
});

test('Dirty Dozen #10 & #12: Verified email enforcement and timeline protection', () => {
  assert.match(rulesText, /request\.auth\.token\.email_verified == true/);
  assert.match(rulesText, /match \/reportUpdates\/\{updateId\}/);
});
