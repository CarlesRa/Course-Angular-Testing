import { beforeEach, describe, expect, it } from 'vitest';
import { DurationFormatPipe } from './duration-format.pipe';

describe('DurationFormatPipe', () => {
  let pipe: DurationFormatPipe;

  beforeEach(() => {
    pipe = new DurationFormatPipe();
  });

  it('should create the pipe', () => {
    expect(pipe).toBeTruthy();
  });

  it('should format duration', () => {
    const result = pipe.transform('05:00');
    expect(result).toBe('05h 00m');
  });

  it('should handle null or undefined', () => {
    expect(pipe.transform(<any> null)).toBe('');
    expect(pipe.transform(<any> undefined)).toBe('');
  });

  it('should return the original value if invalid input',() => {
    const result = pipe.transform('90');
    expect(result).toBe('90');
  });

  it('should only format the first two parts', () => {
    const result = pipe.transform('05:30:00');
    expect(result).toBe('05h 30m');
  });

});