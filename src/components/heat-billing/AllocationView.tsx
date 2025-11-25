import React, { useState } from 'react';
import { Card, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Input } from '../ui/Input';
import { Table, TableHeader, TableBody, TableRow, TableCell } from '../ui/Table';
import { TenantAllocation, BillingPeriod } from '@/types/heat-billing';
import { formatCurrency, formatDate } from '@/utils/formatting';
import { Download, FileText, Search, Filter } from 'lucide-react';

interface AllocationViewProps {
  period: BillingPeriod;
  allocations: TenantAllocation[];
  onTenantClick: (allocation: TenantAllocation) => void;
  onBack: () => void;
}

export const AllocationView: React.FC<AllocationViewProps> = ({
  period,
  allocations,
  onTenantClick,
  onBack,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterUnit, setFilterUnit] = useState<string>('all');
  
  // Get unique units for filter
  const units = Array.from(new Set(allocations.map((a) => a.unitName))).sort();
  
  // Filter allocations
  const filteredAllocations = allocations.filter((allocation) => {
    const matchesSearch =
      allocation.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      allocation.unitName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterUnit === 'all' || allocation.unitName === filterUnit;
    
    return matchesSearch && matchesFilter;
  });
  
  const totalFixed = allocations.reduce((sum, a) => sum + a.fixedCost, 0);
  const totalVariable = allocations.reduce((sum, a) => sum + a.variableCost, 0);
  const totalCost = allocations.reduce((sum, a) => sum + a.totalCost, 0);
  
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'draft':
        return 'default';
      case 'ready':
        return 'info';
      case 'finalized':
        return 'success';
      default:
        return 'default';
    }
  };
  
  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'draft':
        return 'Draft';
      case 'ready':
        return 'Ready';
      case 'finalized':
        return 'Finalized';
      default:
        return status;
    }
  };
  
  return (
    <div className="p-8">
      <Card>
        <CardHeader
          title={`Allocation Results`}
          subtitle={`${formatDate(period.periodStart)} – ${formatDate(period.periodEnd)}`}
          action={
            <div className="flex items-center space-x-3">
              <Badge variant={getStatusVariant(period.status)}>
                {getStatusLabel(period.status)}
              </Badge>
              <Button variant="outline" onClick={onBack}>
                ← Back to Overview
              </Button>
            </div>
          }
        />
        
        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Total Cost</p>
            <p className="text-2xl font-bold text-primary-900">{formatCurrency(totalCost)}</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Fixed Share</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalFixed)}</p>
            <p className="text-xs text-gray-500 mt-1">{period.fixedSharePercent}%</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Variable Share</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalVariable)}</p>
            <p className="text-xs text-gray-500 mt-1">{period.variableSharePercent}%</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-600 mb-1">Tenants</p>
            <p className="text-2xl font-bold text-gray-900">{allocations.length}</p>
          </div>
        </div>
        
        {/* Filters and Actions */}
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search tenant or unit..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                icon={<Search className="w-4 h-4" />}
                className="w-64"
              />
            </div>
            
            <div className="relative">
              <select
                value={filterUnit}
                onChange={(e) => setFilterUnit(e.target.value)}
                className="px-4 py-2.5 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none bg-white"
              >
                <option value="all">All Units</option>
                {units.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
              <Filter className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button variant="outline" disabled>
              <Download className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
            <Button variant="outline" disabled>
              <FileText className="w-4 h-4 mr-2" />
              Generate Letters
            </Button>
          </div>
        </div>
        
        {/* Allocations Table */}
        <Table>
          <TableHeader>
            <TableRow>
              <TableCell header>Tenant</TableCell>
              <TableCell header>Unit</TableCell>
              <TableCell header align="center">Days</TableCell>
              <TableCell header align="right">Area Share</TableCell>
              <TableCell header align="right">Consumption Share</TableCell>
              <TableCell header align="right">Fixed Cost</TableCell>
              <TableCell header align="right">Variable Cost</TableCell>
              <TableCell header align="right">Total Cost</TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAllocations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8}>
                  <div className="text-center py-8">
                    <p className="text-gray-500">No allocations found</p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredAllocations.map((allocation) => (
                <TableRow
                  key={allocation.id}
                  onClick={() => onTenantClick(allocation)}
                  className="cursor-pointer"
                >
                  <TableCell>
                    <span className="font-medium text-gray-900">{allocation.tenantName}</span>
                  </TableCell>
                  <TableCell>
                    <span className="text-gray-600">{allocation.unitName}</span>
                  </TableCell>
                  <TableCell align="center">
                    <span className="text-sm text-gray-600">
                      {allocation.days} / {allocation.totalDays}
                    </span>
                  </TableCell>
                  <TableCell align="right">
                    <span className="text-sm text-gray-600">
                      {allocation.areaShare.toFixed(1)}%
                    </span>
                  </TableCell>
                  <TableCell align="right">
                    <span className="text-sm text-gray-600">
                      {allocation.consumptionShare.toFixed(1)}%
                    </span>
                  </TableCell>
                  <TableCell align="right">
                    <span className="text-gray-900">{formatCurrency(allocation.fixedCost)}</span>
                  </TableCell>
                  <TableCell align="right">
                    <span className="text-gray-900">
                      {formatCurrency(allocation.variableCost)}
                    </span>
                  </TableCell>
                  <TableCell align="right">
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(allocation.totalCost)}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
        
        {filteredAllocations.length > 0 && (
          <div className="mt-4 text-sm text-gray-600">
            Showing {filteredAllocations.length} of {allocations.length} tenant(s)
          </div>
        )}
      </Card>
    </div>
  );
};

