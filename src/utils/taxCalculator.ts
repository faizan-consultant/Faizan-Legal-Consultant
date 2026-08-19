import { TaxCalculationResult } from '../types';

/**
 * Pakistan FBR Income Tax Calculator
 * Tax Year 2024-2025 / 2025-2026 Slabs
 */

// Salaried Individual Tax Slabs (where salary constitutes more than 75% of taxable income)
export function calculateSalariedTax(monthlySalary: number): TaxCalculationResult {
  const annualSalary = monthlySalary * 12;
  let annualTax = 0;
  let slabDescription = 'Exempt (Tax free up to PKR 600,000/year)';

  if (annualSalary <= 600000) {
    annualTax = 0;
    slabDescription = '0% Tax (Up to PKR 600,000)';
  } else if (annualSalary <= 1200000) {
    // 5% of amount exceeding 600,000
    annualTax = (annualSalary - 600000) * 0.05;
    slabDescription = '5% of amount exceeding PKR 600,000';
  } else if (annualSalary <= 2200000) {
    // 30,000 + 15% exceeding 1,200,000
    annualTax = 30000 + (annualSalary - 1200000) * 0.15;
    slabDescription = 'PKR 30,000 + 15% of amount exceeding PKR 1,200,000';
  } else if (annualSalary <= 3200000) {
    // 180,000 + 25% exceeding 2,200,000
    annualTax = 180000 + (annualSalary - 2200000) * 0.25;
    slabDescription = 'PKR 180,000 + 25% of amount exceeding PKR 2,200,000';
  } else if (annualSalary <= 4100000) {
    // 430,000 + 30% exceeding 3,200,000
    annualTax = 430000 + (annualSalary - 3200000) * 0.30;
    slabDescription = 'PKR 430,000 + 30% of amount exceeding PKR 3,200,000';
  } else {
    // 700,000 + 35% exceeding 4,100,000
    annualTax = 700000 + (annualSalary - 4100000) * 0.35;
    slabDescription = 'PKR 700,000 + 35% of amount exceeding PKR 4,100,000';
  }

  const monthlyTax = Math.round(annualTax / 12);
  const effectiveRate = annualSalary > 0 ? (annualTax / annualSalary) * 100 : 0;

  return {
    monthlySalary,
    annualSalary,
    annualTax: Math.round(annualTax),
    monthlyTax,
    effectiveRate: Number(effectiveRate.toFixed(2)),
    slabDescription,
    isSalaried: true,
  };
}

// Business Individual / Sole Proprietor / AOP Tax Slabs
export function calculateBusinessTax(monthlyIncome: number): TaxCalculationResult {
  const annualIncome = monthlyIncome * 12;
  let annualTax = 0;
  let slabDescription = 'Exempt (Tax free up to PKR 600,000/year)';

  if (annualIncome <= 600000) {
    annualTax = 0;
    slabDescription = '0% Tax (Up to PKR 600,000)';
  } else if (annualIncome <= 1200000) {
    annualTax = (annualIncome - 600000) * 0.15;
    slabDescription = '15% of amount exceeding PKR 600,000';
  } else if (annualIncome <= 1600000) {
    annualTax = 90000 + (annualIncome - 1200000) * 0.20;
    slabDescription = 'PKR 90,000 + 20% of amount exceeding PKR 1,200,000';
  } else if (annualIncome <= 3200000) {
    annualTax = 170000 + (annualIncome - 1600000) * 0.30;
    slabDescription = 'PKR 170,000 + 30% of amount exceeding PKR 1,600,000';
  } else if (annualIncome <= 5600000) {
    annualTax = 650000 + (annualIncome - 3200000) * 0.40;
    slabDescription = 'PKR 650,000 + 40% of amount exceeding PKR 3,200,000';
  } else {
    annualTax = 1610000 + (annualIncome - 5600000) * 0.45;
    slabDescription = 'PKR 1,610,000 + 45% of amount exceeding PKR 5,600,000';
  }

  const monthlyTax = Math.round(annualTax / 12);
  const effectiveRate = annualIncome > 0 ? (annualTax / annualIncome) * 100 : 0;

  return {
    monthlySalary: monthlyIncome,
    annualSalary: annualIncome,
    annualTax: Math.round(annualTax),
    monthlyTax,
    effectiveRate: Number(effectiveRate.toFixed(2)),
    slabDescription,
    isSalaried: false,
  };
}

export function formatPKR(amount: number): string {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0,
  }).format(amount).replace('PKR', 'Rs.');
}
