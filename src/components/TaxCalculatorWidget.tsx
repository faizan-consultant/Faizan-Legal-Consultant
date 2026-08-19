import React, { useState } from 'react';
import {
  Calculator,
  Percent,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  ShieldCheck,
  FileCheck,
  TrendingUp,
} from 'lucide-react';
import {
  calculateSalariedTax,
  calculateBusinessTax,
  formatPKR,
} from '../utils/taxCalculator';

interface TaxCalculatorWidgetProps {
  onFileWithUs: (serviceName: string) => void;
}

export const TaxCalculatorWidget: React.FC<TaxCalculatorWidgetProps> = ({
  onFileWithUs,
}) => {
  const [isSalaried, setIsSalaried] = useState(true);
  const [monthlyInput, setMonthlyInput] = useState<number>(150000);

  const result = isSalaried
    ? calculateSalariedTax(monthlyInput)
    : calculateBusinessTax(monthlyInput);

  const predefinedAmounts = [75000, 150000, 250000, 400000, 750000];

  return (
    <section id="tax-estimator" className="py-20 bg-[#002147] text-white relative border-y border-[#003366]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C5A059] block mb-1">
            Interactive FBR Tax Estimator
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
            Pakistan Income Tax Calculator
          </h2>
          <div className="w-12 h-1 bg-[#C5A059] mx-auto my-3 rounded-sm"></div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Estimate your annual tax liability under the current FBR tax slabs
            and let us help you file your return with maximum legal deductions.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="max-w-4xl mx-auto bg-[#001833] border border-[#003366] rounded-sm p-6 sm:p-8 shadow-xl">
          
          {/* Toggle: Salaried vs Business */}
          <div className="flex justify-center mb-8">
            <div className="bg-[#002147] p-1 rounded-sm border border-[#003366] flex w-full max-w-md">
              <button
                id="tax-calc-salaried-tab"
                onClick={() => setIsSalaried(true)}
                className={`flex-1 py-2 px-4 rounded-sm text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  isSalaried
                    ? 'bg-[#C5A059] text-[#002147] shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Salaried Individual
              </button>
              <button
                id="tax-calc-business-tab"
                onClick={() => setIsSalaried(false)}
                className={`flex-1 py-2 px-4 rounded-sm text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  !isSalaried
                    ? 'bg-[#C5A059] text-[#002147] shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Business / Sole Proprietor
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Input Controls */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <label className="block text-xs uppercase tracking-wider font-bold text-slate-300 mb-2">
                  {isSalaried ? 'Monthly Gross Salary (PKR)' : 'Monthly Net Business Income (PKR)'}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">
                    Rs.
                  </span>
                  <input
                    id="tax-income-input"
                    type="number"
                    min="0"
                    step="5000"
                    value={monthlyInput || ''}
                    onChange={(e) => setMonthlyInput(Number(e.target.value) || 0)}
                    className="w-full pl-12 pr-4 py-3 bg-[#002147] border border-[#003366] rounded-sm text-white font-bold text-base focus:outline-none focus:border-[#C5A059] transition-all"
                    placeholder="Enter monthly amount"
                  />
                </div>
              </div>

              {/* Quick Select Buttons */}
              <div>
                <span className="text-[11px] uppercase tracking-wider text-slate-400 block mb-2 font-bold">
                  Quick Presets:
                </span>
                <div className="flex flex-wrap gap-2">
                  {predefinedAmounts.map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setMonthlyInput(amt)}
                      className={`px-3 py-1 rounded-sm text-xs font-semibold border transition-all cursor-pointer ${
                        monthlyInput === amt
                          ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#C5A059]'
                          : 'bg-[#002147] border-[#003366] text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {formatPKR(amt)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Annualized Calculation Info */}
              <div className="bg-[#002147] rounded-sm p-4 border border-[#003366] text-xs space-y-2">
                <div className="flex justify-between text-slate-300">
                  <span>Annualized Income:</span>
                  <span className="font-bold text-white">
                    {formatPKR(result.annualSalary)} / year
                  </span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>FBR Slab Reference:</span>
                  <span className="font-medium text-[#C5A059] text-right">
                    {result.slabDescription}
                  </span>
                </div>
              </div>
            </div>

            {/* Tax Output Summary */}
            <div className="lg:col-span-6 bg-[#002147] rounded-sm p-6 border border-[#003366] space-y-5">
              
              <div className="border-b border-[#003366] pb-4">
                <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">
                  Estimated Tax Liability
                </span>
                <div className="flex items-baseline gap-2 mt-1">
                  <div className="text-3xl font-extrabold text-[#C5A059]">
                    {formatPKR(result.monthlyTax)}
                  </div>
                  <span className="text-xs text-slate-400 font-medium">/ month</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Annual Tax: <span className="text-white font-bold">{formatPKR(result.annualTax)}</span>
                  {' • '}
                  Effective Rate: <span className="text-[#C5A059] font-bold">{result.effectiveRate}%</span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Adjustable withholding tax can reduce this payable!</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Active Taxpayer List (ATL) status gives you 50% discount on withholding taxes.</span>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  id="tax-calc-file-return-btn"
                  onClick={() => onFileWithUs('Income Tax Return Filing')}
                  className="w-full py-3 rounded-sm bg-[#C5A059] hover:bg-[#D9B978] text-[#002147] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>File Your Tax Return With Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

          <div className="mt-6 pt-4 border-t border-[#003366] text-center text-[11px] text-slate-400">
            Estimates are based on general FBR Income Tax Ordinance slabs. Final
            calculations depend on your specific wealth additions, deductions, and
            tax credits.
          </div>

        </div>

      </div>
    </section>
  );
};

