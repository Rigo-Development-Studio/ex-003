import { POLAND_TAX_RULES } from './taxRules';

export interface TaxCalculationResult {
  grossSalary: number;
  socialSecurityZus: number;
  healthInsurance: number;
  taxBase: number;
  annualTaxDue: number;
  annualNetSalary: number;
  monthlyNetSalary: number;
  effectiveTaxRate: number;
}

export function calculatePolandTax(grossSalary: number): TaxCalculationResult {
  if (grossSalary < 0) {
    throw new Error("Salary cannot be negative");
  }

  // 1. Social Security Contributions (ZUS społeczne): 13.71% of gross salary
  const socialSecurityZus = Math.round((grossSalary * POLAND_TAX_RULES.socialSecurityRate) * 100) / 100;

  // 2. Income after ZUS
  const incomeAfterZus = grossSalary - socialSecurityZus;

  // 3. Deductible expenses (Koszty uzyskania przychodu - KUP)
  const kup = POLAND_TAX_RULES.annualKupStandard;

  // 4. Tax base (Podstawa opodatkowania) rounded to nearest PLN
  let taxBase = incomeAfterZus - kup;
  if (taxBase < 0) {
    taxBase = 0;
  }
  const roundedTaxBase = Math.round(taxBase);

  // 5. Tax before reduction (Kwota podatku przed odliczeniem kwoty wolnej)
  let taxBeforeReduction = 0;
  if (roundedTaxBase <= POLAND_TAX_RULES.secondBracketThreshold) {
    taxBeforeReduction = roundedTaxBase * POLAND_TAX_RULES.firstBracketRate;
  } else {
    const firstBracketTax = POLAND_TAX_RULES.secondBracketThreshold * POLAND_TAX_RULES.firstBracketRate;
    const surplus = roundedTaxBase - POLAND_TAX_RULES.secondBracketThreshold;
    const secondBracketTax = surplus * POLAND_TAX_RULES.secondBracketRate;
    taxBeforeReduction = firstBracketTax + secondBracketTax;
  }

  // 6. Apply tax-free reduction amount (kwota zmniejszająca podatek 3,600 PLN for annual scale)
  let annualTaxDue = taxBeforeReduction - POLAND_TAX_RULES.taxReductionAmount;
  if (annualTaxDue < 0) {
    annualTaxDue = 0;
  }
  annualTaxDue = Math.round(annualTaxDue * 100) / 100;

  // 7. Health insurance contribution (składka zdrowotna): 9% of (gross - social security ZUS)
  const healthInsurance = Math.round((incomeAfterZus * POLAND_TAX_RULES.healthInsuranceRate) * 100) / 100;

  // 8. Annual Net Salary = Gross - ZUS społeczne - Zdrowotna - Podatek do zapłaty
  const annualNetSalary = Math.round((grossSalary - socialSecurityZus - healthInsurance - annualTaxDue) * 100) / 100;
  const monthlyNetSalary = Math.round((annualNetSalary / 12) * 100) / 100;

  const effectiveTaxRate = grossSalary > 0 ? Math.round((annualTaxDue / grossSalary) * 10000) / 100 : 0;

  return {
    grossSalary,
    socialSecurityZus,
    healthInsurance,
    taxBase: roundedTaxBase,
    annualTaxDue,
    annualNetSalary,
    monthlyNetSalary,
    effectiveTaxRate,
  };
}
