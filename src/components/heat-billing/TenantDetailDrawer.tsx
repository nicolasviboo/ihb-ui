import React from 'react';
import { Drawer } from '../ui/Drawer';
import { Card } from '../ui/Card';
import { DonutChart } from '../ui/DonutChart';
import { TenantAllocation, BillingPeriod } from '@/types/heat-billing';
import { formatCurrency, formatDate } from '@/utils/formatting';
import { Home, Calendar, TrendingUp, DollarSign, Info } from 'lucide-react';

interface TenantDetailDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  allocation: TenantAllocation | null;
  period: BillingPeriod;
  totalArea: number;
  totalConsumption: number;
}

export const TenantDetailDrawer: React.FC<TenantDetailDrawerProps> = ({
  isOpen,
  onClose,
  allocation,
  period,
  totalArea,
  totalConsumption,
}) => {
  if (!allocation) return null;
  
  const fixedPercentage =
    allocation.totalCost > 0
      ? (allocation.fixedCost / allocation.totalCost) * 100
      : 0;
  
  const dayPercentage = (allocation.days / allocation.totalDays) * 100;
  
  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Tenant Billing Detail"
      width="xl"
    >
      <div className="p-6 space-y-6">
        {/* Header Info */}
        <div className="pb-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            {allocation.tenantName}
          </h2>
          <p className="text-gray-600">{allocation.unitName}</p>
          <p className="text-sm text-gray-500 mt-1">
            {formatDate(period.periodStart)} – {formatDate(period.periodEnd)}
          </p>
        </div>
        
        {/* Total Cost Card */}
        <Card>
          <div className="text-center py-4">
            <p className="text-sm text-gray-600 mb-2">Total Heat Cost</p>
            <p className="text-5xl font-bold text-primary-600 mb-3">
              {formatCurrency(allocation.totalCost)}
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div>
                <p className="text-sm text-gray-600">Fixed</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(allocation.fixedCost)}
                </p>
              </div>
              <div className="w-px h-12 bg-gray-200" />
              <div>
                <p className="text-sm text-gray-600">Variable</p>
                <p className="text-lg font-semibold text-gray-900">
                  {formatCurrency(allocation.variableCost)}
                </p>
              </div>
            </div>
          </div>
        </Card>
        
        {/* Cost Split Visualization */}
        <Card>
          <h3 className="font-semibold text-gray-900 mb-4">Cost Breakdown</h3>
          <div className="flex justify-center mb-6">
            <DonutChart
              value={fixedPercentage}
              size={160}
              strokeWidth={14}
              label="Fixed / Variable"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-primary-50 rounded-lg text-center">
              <p className="text-sm text-gray-600 mb-1">Fixed Share</p>
              <p className="text-2xl font-bold text-primary-700">
                {fixedPercentage.toFixed(1)}%
              </p>
              <p className="text-xs text-gray-600 mt-1">Area-based</p>
            </div>
            <div className="p-4 bg-teal-50 rounded-lg text-center">
              <p className="text-sm text-gray-600 mb-1">Variable Share</p>
              <p className="text-2xl font-bold text-teal-700">
                {(100 - fixedPercentage).toFixed(1)}%
              </p>
              <p className="text-xs text-gray-600 mt-1">Consumption-based</p>
            </div>
          </div>
        </Card>
        
        {/* Fixed Cost Details */}
        <Card>
          <div className="flex items-start space-x-3 mb-4">
            <div className="p-2 bg-primary-100 rounded-lg">
              <Home className="w-5 h-5 text-primary-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Fixed Cost Calculation</h3>
              <p className="text-sm text-gray-600">Based on floor area and occupancy</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Building period</span>
              <span className="font-medium text-gray-900">{allocation.totalDays} days</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Your occupancy</span>
              <span className="font-medium text-gray-900">
                {allocation.days} days ({dayPercentage.toFixed(1)}%)
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Your area share</span>
              <span className="font-medium text-gray-900">
                {allocation.areaShare.toFixed(1)}% of {totalArea.toFixed(0)} m²
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Total fixed cost pool</span>
              <span className="font-medium text-gray-900">
                {formatCurrency((period.totalCost * period.fixedSharePercent) / 100)}
              </span>
            </div>
            <div className="flex justify-between py-3 bg-primary-50 rounded-lg px-4">
              <span className="font-semibold text-gray-900">Your fixed cost</span>
              <span className="font-bold text-primary-700">
                {formatCurrency(allocation.fixedCost)}
              </span>
            </div>
          </div>
        </Card>
        
        {/* Variable Cost Details */}
        <Card>
          <div className="flex items-start space-x-3 mb-4">
            <div className="p-2 bg-teal-100 rounded-lg">
              <TrendingUp className="w-5 h-5 text-teal-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Variable Cost Calculation</h3>
              <p className="text-sm text-gray-600">Based on actual consumption</p>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Your consumption</span>
              <span className="font-medium text-gray-900">{allocation.consumption} units</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Building total consumption</span>
              <span className="font-medium text-gray-900">{totalConsumption} units</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Your consumption share</span>
              <span className="font-medium text-gray-900">
                {allocation.consumptionShare.toFixed(1)}%
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Total variable cost pool</span>
              <span className="font-medium text-gray-900">
                {formatCurrency((period.totalCost * period.variableSharePercent) / 100)}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100">
              <span className="text-gray-600">Occupancy adjustment</span>
              <span className="font-medium text-gray-900">
                {dayPercentage.toFixed(1)}% ({allocation.days} days)
              </span>
            </div>
            <div className="flex justify-between py-3 bg-teal-50 rounded-lg px-4">
              <span className="font-semibold text-gray-900">Your variable cost</span>
              <span className="font-bold text-teal-700">
                {formatCurrency(allocation.variableCost)}
              </span>
            </div>
          </div>
        </Card>
        
        {/* Formula Explanation */}
        <Card>
          <div className="flex items-start space-x-3 mb-4">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Info className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">How This Is Calculated</h3>
              <p className="text-sm text-gray-600">Transparent calculation formulas</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-xs font-semibold text-gray-700 mb-2">FIXED COST FORMULA</p>
              <code className="text-xs text-gray-800 block mb-2">
                Fixed Cost = Total Fixed × (Area Share) × (Days Share)
              </code>
              <code className="text-xs text-gray-600 block">
                {formatCurrency(allocation.fixedCost)} ={' '}
                {formatCurrency((period.totalCost * period.fixedSharePercent) / 100)} ×{' '}
                {allocation.areaShare.toFixed(1)}% × {dayPercentage.toFixed(1)}%
              </code>
            </div>
            
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-xs font-semibold text-gray-700 mb-2">VARIABLE COST FORMULA</p>
              <code className="text-xs text-gray-800 block mb-2">
                Variable Cost = Total Variable × (Consumption Share) × (Days Share)
              </code>
              <code className="text-xs text-gray-600 block">
                {formatCurrency(allocation.variableCost)} ={' '}
                {formatCurrency((period.totalCost * period.variableSharePercent) / 100)} ×{' '}
                {allocation.consumptionShare.toFixed(1)}% × {dayPercentage.toFixed(1)}%
              </code>
            </div>
            
            <div className="p-4 bg-primary-50 rounded-lg border-2 border-primary-200">
              <p className="text-xs font-semibold text-gray-700 mb-2">TOTAL COST</p>
              <code className="text-xs text-gray-800 block">
                Total = Fixed Cost + Variable Cost
              </code>
              <code className="text-xs text-gray-600 block mt-1">
                {formatCurrency(allocation.totalCost)} ={' '}
                {formatCurrency(allocation.fixedCost)} +{' '}
                {formatCurrency(allocation.variableCost)}
              </code>
            </div>
          </div>
        </Card>
        
        {/* Additional Info */}
        <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <h4 className="font-medium text-yellow-900 mb-2 flex items-center">
            <Info className="w-4 h-4 mr-2" />
            Questions or Concerns?
          </h4>
          <p className="text-sm text-yellow-800">
            If you have questions about this billing or believe there is an error, please
            contact the property management. All calculations follow Swiss heating cost
            allocation regulations (VHKA).
          </p>
        </div>
      </div>
    </Drawer>
  );
};

