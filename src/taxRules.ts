export interface TaxRuleConfig {
  taxFreeAmount: number; // 30,000 PLN
  taxReductionAmount: number; // 3,600 PLN (12% of 30,000)
  firstBracketRate: number; // 0.12 (12%)
  secondBracketRate: number; // 0.32 (32%)
  secondBracketThreshold: number; // 120,000 PLN
  socialSecurityRate: number; // Standard ZUS employee social contributions ~13.71%
  healthInsuranceRate: number; // Health insurance (składka zdrowotna) ~9% of base
  annualKupStandard: number; // Koszty uzyskania przychodu (standard annual employee expenses) e.g., 3,000 PLN
}

export const POLAND_TAX_RULES: TaxRuleConfig = {
  taxFreeAmount: 30000,
  taxReductionAmount: 3600,
  firstBracketRate: 0.12,
  secondBracketRate: 0.32,
  secondBracketThreshold: 120000,
  socialSecurityRate: 0.1371, // 13.71% (emerytalna 9.76% + rentowa 1.5% + chorobowa 2.45%)
  healthInsuranceRate: 0.09, // 9%
  annualKupStandard: 3000, // standard annual KUP for single employment contract (umowa o pracę)
};
