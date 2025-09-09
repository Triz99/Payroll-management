import React, { useState } from 'react';
import { DollarSign, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import type { PayrollTypeData, Earning, Deduction } from '../types';

interface PayComponentsProps {
  data: PayrollTypeData;
  updateData: (section: keyof PayrollTypeData, data: any) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export const PayComponents: React.FC<PayComponentsProps> = ({ data, updateData }) => {
  const [expandedSections, setExpandedSections] = useState({
    basePay: true,
    earnings: true,
    deductions: true
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const addEarning = () => {
    const newEarning: Earning = {
      id: Date.now().toString(),
      type: '',
      calculation: 'Fixed',
      amount: '',
      taxable: true
    };
    updateData('payComponents', {
      earnings: [...data.payComponents.earnings, newEarning]
    });
  };

  const updateEarning = (id: string, field: keyof Earning, value: any) => {
    const updated = data.payComponents.earnings.map(earning =>
      earning.id === id ? { ...earning, [field]: value } : earning
    );
    updateData('payComponents', { earnings: updated });
  };

  const removeEarning = (id: string) => {
    const updated = data.payComponents.earnings.filter(earning => earning.id !== id);
    updateData('payComponents', { earnings: updated });
  };

  const addDeduction = () => {
    const newDeduction: Deduction = {
      id: Date.now().toString(),
      type: '',
      amount: '',
      preTax: false
    };
    updateData('payComponents', {
      deductions: [...data.payComponents.deductions, newDeduction]
    });
  };

  const updateDeduction = (id: string, field: keyof Deduction, value: any) => {
    const updated = data.payComponents.deductions.map(deduction =>
      deduction.id === id ? { ...deduction, [field]: value } : deduction
    );
    updateData('payComponents', { deductions: updated });
  };

  const removeDeduction = (id: string) => {
    const updated = data.payComponents.deductions.filter(deduction => deduction.id !== id);
    updateData('payComponents', { deductions: updated });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-8 h-8 bg-yellow-100 rounded-lg mr-3">
              <DollarSign className="w-5 h-5 text-yellow-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Pay Components</h2>
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {/* Base Pay Setup */}
          <div className="border border-gray-200 rounded-lg">
            <button
              onClick={() => toggleSection('basePay')}
              className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-t-lg"
            >
              <h3 className="text-md font-medium text-gray-900">Base Pay Setup</h3>
              {expandedSections.basePay ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            
            {expandedSections.basePay && (
              <div className="p-4 space-y-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Calculation Method
                    </label>
                    <select
                      value={data.payComponents.basePay.calculationMethod}
                      onChange={(e) => updateData('payComponents', {
                        basePay: { ...data.payComponents.basePay, calculationMethod: e.target.value }
                      })}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Fixed">Fixed</option>
                      <option value="Hourly">Hourly</option>
                      <option value="Commission">Commission</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Default Rate ($)
                    </label>
                    <input
                      type="number"
                      value={data.payComponents.basePay.defaultRate}
                      onChange={(e) => updateData('payComponents', {
                        basePay: { ...data.payComponents.basePay, defaultRate: e.target.value }
                      })}
                      className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                      placeholder="0.00"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={data.payComponents.basePay.overtimeRules}
                      onChange={(e) => updateData('payComponents', {
                        basePay: { ...data.payComponents.basePay, overtimeRules: e.target.checked }
                      })}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-sm font-medium text-gray-700">
                      Enable Overtime Rules
                    </span>
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Earnings Additions */}
          <div className="border border-gray-200 rounded-lg">
            <button
              onClick={() => toggleSection('earnings')}
              className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-t-lg"
            >
              <h3 className="text-md font-medium text-gray-900">Earnings Additions</h3>
              {expandedSections.earnings ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            
            {expandedSections.earnings && (
              <div className="p-4 space-y-4">
                {data.payComponents.earnings.map((earning) => (
                  <div key={earning.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Type
                        </label>
                        <select
                          value={earning.type}
                          onChange={(e) => updateEarning(earning.id, 'type', e.target.value)}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select type...</option>
                          <option value="Bonus">Bonus</option>
                          <option value="Commission">Commission</option>
                          <option value="Allowance">Allowance</option>
                          <option value="Overtime">Overtime</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Calculation
                        </label>
                        <select
                          value={earning.calculation}
                          onChange={(e) => updateEarning(earning.id, 'calculation', e.target.value)}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="Fixed">Fixed</option>
                          <option value="Percentage">% of base</option>
                          <option value="Formula">Formula Builder</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Amount
                        </label>
                        <input
                          type="number"
                          value={earning.amount}
                          onChange={(e) => updateEarning(earning.id, 'amount', e.target.value)}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="0.00"
                        />
                      </div>
                      
                      <div className="flex items-end space-x-2">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={earning.taxable}
                            onChange={(e) => updateEarning(earning.id, 'taxable', e.target.checked)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-xs text-gray-700">Taxable</span>
                        </label>
                        <button
                          onClick={() => removeEarning(earning.id)}
                          className="p-2 text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addEarning}
                  className="w-full flex items-center justify-center px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:text-gray-800 hover:border-gray-400"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Earning
                </button>
              </div>
            )}
          </div>

          {/* Deductions */}
          <div className="border border-gray-200 rounded-lg">
            <button
              onClick={() => toggleSection('deductions')}
              className="w-full px-4 py-3 flex items-center justify-between bg-gray-50 hover:bg-gray-100 rounded-t-lg"
            >
              <h3 className="text-md font-medium text-gray-900">Deductions</h3>
              {expandedSections.deductions ? (
                <ChevronUp className="w-5 h-5 text-gray-500" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-500" />
              )}
            </button>
            
            {expandedSections.deductions && (
              <div className="p-4 space-y-4">
                {data.payComponents.deductions.map((deduction) => (
                  <div key={deduction.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Deduction Type
                        </label>
                        <select
                          value={deduction.type}
                          onChange={(e) => updateDeduction(deduction.id, 'type', e.target.value)}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select type...</option>
                          <option value="Tax">Tax</option>
                          <option value="Insurance">Insurance</option>
                          <option value="Pension">Pension</option>
                          <option value="Custom">Custom</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Amount/Formula
                        </label>
                        <input
                          type="number"
                          value={deduction.amount}
                          onChange={(e) => updateDeduction(deduction.id, 'amount', e.target.value)}
                          className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="0.00"
                        />
                      </div>
                      
                      <div className="flex items-end">
                        <label className="flex items-center">
                          <input
                            type="checkbox"
                            checked={deduction.preTax}
                            onChange={(e) => updateDeduction(deduction.id, 'preTax', e.target.checked)}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <span className="ml-2 text-sm text-gray-700">Pre-tax</span>
                        </label>
                      </div>
                      
                      <div className="flex items-end">
                        <button
                          onClick={() => removeDeduction(deduction.id)}
                          className="p-2 text-red-600 hover:text-red-800"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                
                <button
                  onClick={addDeduction}
                  className="w-full flex items-center justify-center px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:text-gray-800 hover:border-gray-400"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Add Deduction
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
