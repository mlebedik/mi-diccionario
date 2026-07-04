import { describe, expect, it } from 'vitest';
import { gradeAnswer, normalize, stripArticle } from './text';

describe('normalize', () => {
  it('lowercases and strips accents', () => {
    expect(normalize('CERVEZA')).toBe('cerveza');
    expect(normalize('Sígueme')).toBe('sigueme');
  });

  it('collapses extra whitespace', () => {
    expect(normalize('  la   mesa  ')).toBe('la mesa');
  });
});

describe('stripArticle', () => {
  it('removes a leading Spanish article', () => {
    expect(stripArticle('la cuenta')).toBe('cuenta');
    expect(stripArticle('un pollo')).toBe('pollo');
  });

  it('leaves words without an article untouched', () => {
    expect(stripArticle('gracias')).toBe('gracias');
  });
});

describe('gradeAnswer', () => {
  it('marks an exact match as exact', () => {
    expect(gradeAnswer('la cerveza', 'la cerveza')).toBe('exact');
  });

  it('is accent- and case-insensitive', () => {
    expect(gradeAnswer('SIGUEME', 'sígueme')).toBe('exact');
  });

  it('accepts an answer missing the article', () => {
    expect(gradeAnswer('cuenta', 'la cuenta')).toBe('exact');
  });

  it('gives close credit for a partial match', () => {
    expect(gradeAnswer('pollo', 'un pollo con arroz')).toBe('close');
  });

  it('marks an unrelated answer as incorrect', () => {
    expect(gradeAnswer('gato', 'la cerveza')).toBe('incorrect');
  });

  it('treats an empty answer as incorrect', () => {
    expect(gradeAnswer('   ', 'gracias')).toBe('incorrect');
  });
});
