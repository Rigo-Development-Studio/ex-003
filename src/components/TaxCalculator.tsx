import React, { useState } from 'react';
import { calculatePolandTax, TaxCalculationResult } from '../calculator';

export default function TaxCalculator() {
  const [inputVal, setInputVal] = useState<string>('80000');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<TaxCalculationResult | null>(() => {
    try {
      return calculatePolandTax(80000);
    } catch {
      return null;
    }
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputVal(val);

    if (val.trim() === '') {
      setError('Please enter a valid salary amount.');
      setResult(null);
      return;
    }

    const num = Number(val);
    if (isNaN(num)) {
      setError('Salary must be a valid number.');
      setResult(null);
      return;
    }

    if (num < 0) {
      setError('Salary cannot be negative');
      setResult(null);
      return;
    }

    setError(null);
    try {
      const res = calculatePolandTax(num);
      setResult(res);
    } catch (err: any) {
      setError(err.message || 'Calculation error');
      setResult(null);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN' }).format(amount);
  };

  return (
    <div style={{ maxWidth: '700px', margin: '40px auto', padding: '24px', fontFamily: 'system-ui, sans-serif', background: '#f9fafb', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px', textAlign: 'center' }}>
        Poland Tax Calculator (PIT / Polski Ład)
      </h1>
      <p style={{ color: '#4b5563', textAlign: 'center', marginBottom: '24px', fontSize: '14px' }}>
        Calculate annual income tax, social contributions, and net earnings in PLN.
      </p>

      <div style={{ marginBottom: '20px', background: '#fff', padding: '20px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
        <label htmlFor="grossSalary" style={{ display: 'block', fontWeight: 600, marginBottom: '8px', color: '#374151' }}>
          Annual Gross Salary (PLN)
        </label>
        <div style={{ display: 'flex', gap: '12px' }}>
          <input
            id="grossSalary"
            type="number"
            min="0"
            step="100"
            value={inputVal}
            onChange={handleInputChange}
            placeholder="e.g. 80000"
            style={{ flex: 1, padding: '10px 14px', borderRadius: '6px', border: error ? '1px solid #ef4444' : '1px solid #d1d5db', fontSize: '16px', outline: 'none' }}
          />
        </div>
        {error && (
          <p style={{ color: '#ef4444', fontSize: '13px', marginTop: '6px', fontWeight: 500 }}>
            {error}
          </p>
        )}
      </div>

      {result && (
        <div style={{ background: '#ffffff', padding: '24px', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', marginBottom: '16px', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px' }}>
            Financial Breakdown ({formatCurrency(result.grossSalary)} Gross)
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
            <div style={{ background: '#f3f4f6', padding: '12px', borderRadius: '6px' }}>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>Annual Gross Salary</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937' }}>{formatCurrency(result.grossSalary)}</div>
            </div>
            <div style={{ background: '#fee2e2', padding: '12px', borderRadius: '6px' }}>
              <div style={{ fontSize: '12px', color: '#991b1b' }}>Social Security (ZUS 13.71%)</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#991b1b' }}>-{formatCurrency(result.socialSecurityZus)}</div>
            </div>
            <div style={{ background: '#fee2e2', padding: '12px', borderRadius: '6px' }}>
              <div style={{ fontSize: '12px', color: '#991b1b' }}>Health Insurance (9%)</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#991b1b' }}>-{formatCurrency(result.healthInsurance)}</div>
            </div>
            <div style={{ background: '#f3f4f6', padding: '12px', borderRadius: '6px' }}>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>Tax Base (Podstawa opodatkowania)</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937' }}>{formatCurrency(result.taxBase)}</div>
            </div>
            <div style={{ background: '#fee2e2', padding: '12px', borderRadius: '6px' }}>
              <div style={{ fontSize: '12px', color: '#991b1b' }}>Annual Tax Due (PIT)</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#991b1b' }}>-{formatCurrency(result.annualTaxDue)}</div>
            </div>
            <div style={{ background: '#ecfdf5', padding: '12px', borderRadius: '6px' }}>
              <div style={{ fontSize: '12px', color: '#065f46' }}>Annual Net Salary</div>
              <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#065f46' }}>{formatCurrency(result.annualNetSalary)}</div>
            </div>
          </div>

          <div style={{ background: '#f0fdf4', padding: '16px', borderRadius: '8px', border: '1px solid #bbf7d0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '14px', color: '#166534', fontWeight: '600' }}>Estimated Monthly Net Salary</div>
              <div style={{ fontSize: '22px', color: '#15803d', fontWeight: 'bold' }}>{formatCurrency(result.monthlyNetSalary)}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: '#166534' }}>Effective Tax Rate</div>
              <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#166534' }}>{result.effectiveTaxRate}%</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
