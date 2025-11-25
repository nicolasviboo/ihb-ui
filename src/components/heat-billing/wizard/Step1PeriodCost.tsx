import React, { useState, useEffect } from 'react';
import { Card } from '../../ui/Card';
import { Input } from '../../ui/Input';
import { Slider } from '../../ui/Slider';
import { DonutChart } from '../../ui/DonutChart';
import { Calendar, DollarSign } from 'lucide-react';
import { WizardData, CostBreakdown } from '@/types/heat-billing';

interface Step1Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

export const Step1PeriodCost: React.FC<Step1Props> = ({ data, onChange }) => {
  const [periodStart, setPeriodStart] = useState(
    data.periodStart ? formatDateInput(data.periodStart) : ''
  );
  const [periodEnd, setPeriodEnd] = useState(
    data.periodEnd ? formatDateInput(data.periodEnd) : ''
  );
  const [totalCost, setTotalCost] = useState(data.totalCost?.toString() || '');
  const [fixedShare, setFixedShare] = useState(data.fixedSharePercent || 40);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [breakdown, setBreakdown] = useState<CostBreakdown>(
    data.costBreakdown || {
      energyCost: 0,
      meteringServiceCost: 0,
      maintenanceCost: 0,
      otherCosts: 0,
    }
  );
  const [dateError, setDateError] = useState<string>('');
  const [dateWarning, setDateWarning] = useState<string>('');
  
  const variableShare = 100 - fixedShare;
  
  // Get today's date for validation
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  // Validate dates
  const validateDates = (start: string, end: string) => {
    if (!start || !end) {
      setDateError('');
      setDateWarning('');
      return true;
    }
    
    const startDate = new Date(start);
    const endDate = new Date(end);
    
    // Check if end date is before start date (blocking error)
    if (endDate <= startDate) {
      setDateError('End date must be after start date');
      setDateWarning('');
      return false;
    }
    
    // Clear error if dates are valid
    setDateError('');
    
    // Check if dates are in the future (warning only)
    if (startDate > today || endDate > today) {
      setDateWarning('Note: You have selected a future date for the billing period');
      return true; // Still allow to proceed
    }
    
    setDateWarning('');
    return true;
  };
  
  useEffect(() => {
    const updates: Partial<WizardData> = {};
    
    // Validate dates before updating
    const isValid = validateDates(periodStart, periodEnd);
    
    if (periodStart && isValid) {
      updates.periodStart = new Date(periodStart);
    }
    if (periodEnd && isValid) {
      updates.periodEnd = new Date(periodEnd);
    }
    if (totalCost) {
      updates.totalCost = parseFloat(totalCost);
    }
    updates.fixedSharePercent = fixedShare;
    updates.variableSharePercent = variableShare;
    
    if (showBreakdown) {
      updates.costBreakdown = breakdown;
    }
    
    onChange(updates);
  }, [periodStart, periodEnd, totalCost, fixedShare, variableShare, breakdown, showBreakdown]);
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Period & Cost
        </h2>
        <p className="text-gray-600">
          Define the billing period and total heat costs for this building
        </p>
      </div>
      
      <Card>
        <div className="space-y-6">
          {/* Billing Period */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Billing Period</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input
                type="date"
                label="Start Date"
                value={periodStart}
                onChange={(e) => {
                  setPeriodStart(e.target.value);
                  validateDates(e.target.value, periodEnd);
                }}
                icon={<Calendar className="w-4 h-4" />}
              />
              <Input
                type="date"
                label="End Date"
                value={periodEnd}
                onChange={(e) => {
                  setPeriodEnd(e.target.value);
                  validateDates(periodStart, e.target.value);
                }}
                min={periodStart}
                icon={<Calendar className="w-4 h-4" />}
              />
            </div>
            {dateError && (
              <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2">
                <svg className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-red-700">{dateError}</p>
              </div>
            )}
            {dateWarning && !dateError && (
              <div className="mt-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start space-x-2">
                <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm text-yellow-700">{dateWarning}</p>
              </div>
            )}
          </div>
          
          {/* Total Cost */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">Total Heat Cost</h3>
            <Input
              type="number"
              label="Total Cost (CHF)"
              value={totalCost}
              onChange={(e) => setTotalCost(e.target.value)}
              placeholder="24300.00"
              hint="Total cost from energy provider invoice"
              icon={<DollarSign className="w-4 h-4" />}
            />
            
            <button
              onClick={() => setShowBreakdown(!showBreakdown)}
              className="text-sm text-primary-600 hover:text-primary-700 mt-3"
            >
              {showBreakdown ? '− Hide' : '+ Show'} optional cost breakdown
            </button>
            
            {showBreakdown && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-3">
                <Input
                  type="number"
                  label="Energy Cost"
                  value={breakdown.energyCost}
                  onChange={(e) =>
                    setBreakdown({ ...breakdown, energyCost: parseFloat(e.target.value) || 0 })
                  }
                  placeholder="0.00"
                />
                <Input
                  type="number"
                  label="Metering Service Cost"
                  value={breakdown.meteringServiceCost}
                  onChange={(e) =>
                    setBreakdown({
                      ...breakdown,
                      meteringServiceCost: parseFloat(e.target.value) || 0,
                    })
                  }
                  placeholder="0.00"
                />
                <Input
                  type="number"
                  label="Maintenance Cost"
                  value={breakdown.maintenanceCost}
                  onChange={(e) =>
                    setBreakdown({
                      ...breakdown,
                      maintenanceCost: parseFloat(e.target.value) || 0,
                    })
                  }
                  placeholder="0.00"
                />
                <Input
                  type="number"
                  label="Other Costs"
                  value={breakdown.otherCosts}
                  onChange={(e) =>
                    setBreakdown({ ...breakdown, otherCosts: parseFloat(e.target.value) || 0 })
                  }
                  placeholder="0.00"
                />
              </div>
            )}
          </div>
          
          {/* Fixed/Variable Split */}
          <div>
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Fixed / Variable Split
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              <div className="lg:col-span-2 space-y-4">
                <Slider
                  label="Fixed Share"
                  value={fixedShare}
                  onChange={setFixedShare}
                  min={0}
                  max={100}
                  step={1}
                  suffix="%"
                />
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-primary-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Fixed (area-based)</p>
                    <p className="text-2xl font-bold text-primary-700">{fixedShare}%</p>
                    {totalCost && (
                      <p className="text-sm text-gray-600 mt-1">
                        CHF {((parseFloat(totalCost) * fixedShare) / 100).toLocaleString('de-CH', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    )}
                  </div>
                  <div className="p-4 bg-primary-50 rounded-lg">
                    <p className="text-sm text-gray-600 mb-1">Variable (consumption)</p>
                    <p className="text-2xl font-bold text-primary-700">{variableShare}%</p>
                    {totalCost && (
                      <p className="text-sm text-gray-600 mt-1">
                        CHF{' '}
                        {((parseFloat(totalCost) * variableShare) / 100).toLocaleString('de-CH', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        })}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <DonutChart value={fixedShare} size={140} strokeWidth={12} />
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

