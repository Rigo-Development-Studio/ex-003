import { describe, it, expect } from 'vitest';
import { calculatePolandTax } from '../src/calculator';
import { POLAND_TAX_RULES } from '../src/taxRules';

describe('Poland Tax Calculator Tests', () => {
  it('should calculate tax correctly for salary within first bracket (80,000 PLN)', () => {
    const result = calculatePolandTax(80000);
    expect(result.grossSalary).toBe(80000);
    expect(result.socialSecurityZus).toBe(Math.round(80000 * POLAND_TAX_RULES.socialSecurityRate * 100) / 100);
    expect(result.annualTaxDue).toBeGreaterThan(0);
    expect(result.annualNetSalary).toBeLessThan(80000);
    expect(result.monthlyNetSalary).toBe(Math.round((result.annualNetSalary / 12) * 100) / 100);
  });

  it('should calculate tax correctly for salary exceeding second bracket (180,000 PLN)', () => {
    const result = calculatePolandTax(180000);
    expect(result.grossSalary).toBe(180000);
    expect(result.taxBase).toBeGreaterThan(120000);
    // Surplus above 120k is taxed at 32%
    expect(result.annualTaxDue).toBeGreaterThan(
      (120000 * POLAND_TAX_RULES.firstBracketRate - POLAND_TAX_RULES.taxReductionAmount)
    );
  });

  it('should throw error on negative salary input', () => {
    expect(() => calculatePolandTax(-5000)).toThrow('Salary cannot be negative');
  });

  it('should handle zero salary correctly', () => {
    const result = calculatePolandTax(0);
    expect(result.grossSalary).toBe(0);
    expect(result.socialSecurityZus).toBe(0);
    expect(result.annualTaxDue).toBe(0);
    expect(result.annualNetSalary).toBe(0);
  });
});
