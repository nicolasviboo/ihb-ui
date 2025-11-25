import React, { useMemo } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { DonutChart } from '../../ui/DonutChart';
import { TrendingUp, Users, Home, DollarSign } from 'lucide-react';
import { WizardData, TenantAllocation } from '@/types/heat-billing';
import { formatCurrency, formatDate } from '@/utils/formatting';

interface Step5Props {
  data: WizardData;
  onGenerate: () => void;
}

export const Step5Review: React.FC<Step5Props> = ({ data, onGenerate }) => {
  // Calculate allocations
  const allocations = useMemo(() => {
    return calculateAllocations(data);
  }, [data]);
  
  const totalCost = data.totalCost || 0;
  const fixedCost = (totalCost * (data.fixedSharePercent || 0)) / 100;
  const variableCost = (totalCost * (data.variableSharePercent || 0)) / 100;
  const totalConsumption = data.consumptionData?.reduce((sum, c) => sum + c.consumption, 0) || 0;
  const totalArea = data.units?.reduce((sum, u) => sum + u.floorArea, 0) || 0;
  const totalTenants = allocations.length;
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Review & Generate</h2>
        <p className="text-gray-600">
          Review the allocation summary before generating the final billing
        </p>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-4">
        <Card padding="sm">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-primary-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Cost</p>
              <p className="text-xl font-bold text-gray-900">
                {formatCurrency(totalCost)}
              </p>
            </div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Home className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Units</p>
              <p className="text-xl font-bold text-gray-900">{data.units?.length || 0}</p>
            </div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-green-100 rounded-lg">
              <Users className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Tenants</p>
              <p className="text-xl font-bold text-gray-900">{totalTenants}</p>
            </div>
          </div>
        </Card>
        
        <Card padding="sm">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Consumption</p>
              <p className="text-xl font-bold text-gray-900">{totalConsumption}</p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Cost Split Visualization */}
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-6">Cost Distribution</h3>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2 space-y-4">
            <div className="p-5 bg-gradient-to-r from-primary-50 to-primary-100 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Fixed Share (Area-based)</span>
                <span className="text-lg font-bold text-primary-700">
                  {data.fixedSharePercent}%
                </span>
              </div>
              <div className="text-2xl font-bold text-primary-900 mb-1">
                {formatCurrency(fixedCost)}
              </div>
              <p className="text-xs text-gray-600">
                Distributed based on floor area and occupancy days
              </p>
            </div>
            
            <div className="p-5 bg-gradient-to-r from-teal-50 to-teal-100 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Variable Share (Consumption)
                </span>
                <span className="text-lg font-bold text-teal-700">
                  {data.variableSharePercent}%
                </span>
              </div>
              <div className="text-2xl font-bold text-teal-900 mb-1">
                {formatCurrency(variableCost)}
              </div>
              <p className="text-xs text-gray-600">
                Distributed based on actual heat consumption
              </p>
            </div>
          </div>
          
          <div className="flex justify-center">
            <DonutChart
              value={data.fixedSharePercent || 0}
              size={180}
              strokeWidth={16}
              label="Fixed / Variable Split"
            />
          </div>
        </div>
      </Card>
      
      {/* Tenant Allocation Preview */}
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Tenant Cost Allocation Preview
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Tenant
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Unit
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                  Days
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                  Fixed
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                  Variable
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                  Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {allocations.map((allocation) => (
                <tr key={allocation.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{allocation.tenantName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-gray-600">{allocation.unitName}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="text-sm text-gray-600">
                      {allocation.days} / {allocation.totalDays}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-900">{formatCurrency(allocation.fixedCost)}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-gray-900">
                      {formatCurrency(allocation.variableCost)}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(allocation.totalCost)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-gray-50 border-t-2 border-gray-300">
              <tr>
                <td colSpan={3} className="px-6 py-4 font-bold text-gray-900">
                  Total
                </td>
                <td className="px-6 py-4 text-right font-bold text-gray-900">
                  {formatCurrency(fixedCost)}
                </td>
                <td className="px-6 py-4 text-right font-bold text-gray-900">
                  {formatCurrency(variableCost)}
                </td>
                <td className="px-6 py-4 text-right font-bold text-gray-900">
                  {formatCurrency(totalCost)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
      
      {/* Period Summary */}
      <Card>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Period Summary</h3>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-sm text-gray-600 mb-1">Billing Period</p>
            <p className="text-base font-medium text-gray-900">
              {data.periodStart && data.periodEnd
                ? `${formatDate(data.periodStart)} – ${formatDate(data.periodEnd)}`
                : 'Not set'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Building Area</p>
            <p className="text-base font-medium text-gray-900">{totalArea} m²</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Total Consumption</p>
            <p className="text-base font-medium text-gray-900">{totalConsumption} units</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Cost per m²</p>
            <p className="text-base font-medium text-gray-900">
              {formatCurrency(totalArea > 0 ? totalCost / totalArea : 0)}/m²
            </p>
          </div>
        </div>
      </Card>
      
      {/* Generate Button */}
      <div className="flex justify-end">
        <Button onClick={onGenerate} variant="primary" size="lg">
          Generate Draft Allocation
        </Button>
      </div>
    </div>
  );
};

// Calculate allocations based on wizard data
function calculateAllocations(data: WizardData): TenantAllocation[] {
  const allocations: TenantAllocation[] = [];
  
  if (!data.units || !data.consumptionData || !data.totalCost) {
    return allocations;
  }
  
  const totalCost = data.totalCost;
  const fixedCost = (totalCost * (data.fixedSharePercent || 0)) / 100;
  const variableCost = (totalCost * (data.variableSharePercent || 0)) / 100;
  
  const totalArea = data.units.reduce((sum, u) => sum + u.floorArea, 0);
  const totalConsumption = data.consumptionData.reduce((sum, c) => sum + c.consumption, 0);
  const totalDays = data.periodStart && data.periodEnd 
    ? Math.round((data.periodEnd.getTime() - data.periodStart.getTime()) / (1000 * 60 * 60 * 24))
    : 365;
  
  data.units.forEach((unit) => {
    const unitConsumption =
      data.consumptionData?.find((c) => c.unitId === unit.id)?.consumption || 0;
    
    unit.contracts.forEach((contract) => {
      // Calculate fixed cost (area-based)
      const areaShare = totalArea > 0 ? unit.floorArea / totalArea : 0;
      const dayShare = totalDays > 0 ? contract.daysCharged / totalDays : 0;
      const tenantFixedCost = fixedCost * areaShare * dayShare;
      
      // Calculate variable cost (consumption-based)
      const consumptionShare = totalConsumption > 0 ? unitConsumption / totalConsumption : 0;
      const tenantVariableCost = variableCost * consumptionShare * dayShare;
      
      allocations.push({
        id: contract.id,
        tenantName: contract.tenantName || 'Unnamed Tenant',
        unitId: unit.id,
        unitName: unit.name,
        days: contract.daysCharged,
        totalDays,
        fixedCost: tenantFixedCost,
        variableCost: tenantVariableCost,
        totalCost: tenantFixedCost + tenantVariableCost,
        areaShare: areaShare * 100,
        consumptionShare: consumptionShare * 100,
        consumption: unitConsumption,
      });
    });
  });
  
  return allocations;
}

