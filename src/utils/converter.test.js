import { expect, test, describe } from 'vitest';
import { convert } from './converter';

describe('Converter Utility', () => {
  describe('Length conversions', () => {
    test('meters to kilometers', () => {
      expect(convert(1000, 'meters', 'kilometers', 'length')).toBe(1);
    });
    test('kilometers to meters', () => {
      expect(convert(1, 'kilometers', 'meters', 'length')).toBe(1000);
    });
    test('miles to meters', () => {
      expect(convert(1, 'miles', 'meters', 'length')).toBeCloseTo(1609.34);
    });
  });

  describe('Weight conversions', () => {
    test('kilograms to grams', () => {
      expect(convert(1, 'kilograms', 'grams', 'weight')).toBe(1000);
    });
    test('pounds to kilograms', () => {
      expect(convert(1, 'pounds', 'kilograms', 'weight')).toBeCloseTo(0.453592);
    });
  });

  describe('Temperature conversions', () => {
    test('celsius to fahrenheit', () => {
      expect(convert(0, 'celsius', 'fahrenheit', 'temperature')).toBe(32);
      expect(convert(100, 'celsius', 'fahrenheit', 'temperature')).toBe(212);
    });
    test('fahrenheit to celsius', () => {
      expect(convert(32, 'fahrenheit', 'celsius', 'temperature')).toBe(0);
      expect(convert(212, 'fahrenheit', 'celsius', 'temperature')).toBe(100);
    });
    test('celsius to kelvin', () => {
      expect(convert(0, 'celsius', 'kelvin', 'temperature')).toBe(273.15);
    });
  });
});
