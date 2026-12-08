import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_DEPARTMENTS,
  ISSUE_CATEGORIES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
} from './belagavi';
import {
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
  translateCategory,
  translateDepartment,
  translatePriority,
  translateStatus,
} from './translations';
import { Language } from '../types/civic';

const LANGUAGES: Language[] = ['en', 'hi', 'mr', 'kn'];

test('LANGUAGE_OPTIONS includes English, Hindi, Marathi, and Kannada', () => {
  const codes = LANGUAGE_OPTIONS.map((opt) => opt.code);
  assert.deepEqual(codes, ['en', 'hi', 'mr', 'kn']);
});

test('all 4 languages define non-empty strings for every TranslationSchema key', () => {
  const enKeys = Object.keys(TRANSLATIONS.en) as Array<keyof typeof TRANSLATIONS.en>;

  for (const lang of LANGUAGES) {
    const dict = TRANSLATIONS[lang];
    assert.ok(dict, `Missing dictionary for ${lang}`);

    for (const key of enKeys) {
      const value = dict[key];
      if (typeof value === 'string') {
        assert.ok(
          value.trim().length > 0,
          `Empty string translation for ${lang}.${String(key)}`
        );
      } else {
        assert.equal(typeof value, 'object', `Expected object for ${lang}.${String(key)}`);
      }
    }
  }
});

test('all 4 languages translate every IssueCategory, IssuePriority, IssueStatus, and default department', () => {
  for (const lang of LANGUAGES) {
    for (const cat of ISSUE_CATEGORIES) {
      const translated = translateCategory(lang, cat.name);
      assert.ok(translated.trim().length > 0, `Missing category ${cat.name} in ${lang}`);
      if (lang !== 'en') {
        assert.notEqual(
          translated,
          cat.name,
          `Category ${cat.name} should be translated in ${lang}`
        );
      }
    }

    for (const prio of ISSUE_PRIORITIES) {
      const translated = translatePriority(lang, prio);
      assert.ok(translated.trim().length > 0, `Missing priority ${prio} in ${lang}`);
      if (lang !== 'en') {
        assert.notEqual(translated, prio, `Priority ${prio} should be translated in ${lang}`);
      }
    }

    for (const st of ISSUE_STATUSES) {
      const translated = translateStatus(lang, st);
      assert.ok(translated.trim().length > 0, `Missing status ${st} in ${lang}`);
      if (lang !== 'en') {
        assert.notEqual(translated, st, `Status ${st} should be translated in ${lang}`);
      }
    }

    for (const dept of DEFAULT_DEPARTMENTS) {
      const translated = translateDepartment(lang, dept.departmentName);
      assert.ok(
        translated.trim().length > 0,
        `Missing department ${dept.departmentName} in ${lang}`
      );
      if (lang !== 'en') {
        assert.notEqual(
          translated,
          dept.departmentName,
          `Department ${dept.departmentName} should be translated in ${lang}`
        );
      }
    }
  }
});
