import React, { useState } from 'react';
import { Plus, Edit2, Eye, Copy, MoreVertical } from 'lucide-react';
import { Card, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { Table, TableHeader, TableBody, TableRow, TableCell } from '../ui/Table';
import { BillingPeriod } from '@/types/heat-billing';
import { formatCurrency, formatDate, formatDateTime } from '@/utils/formatting';

interface BillingPeriodsOverviewProps {
  buildingName: string;
  periods: BillingPeriod[];
  onNewPeriod: () => void;
  onEditPeriod: (periodId: string) => void;
  onViewAllocation: (periodId: string) => void;
  onDuplicatePeriod: (periodId: string) => void;
}

export const BillingPeriodsOverview: React.FC<BillingPeriodsOverviewProps> = ({
  buildingName,
  periods,
  onNewPeriod,
  onEditPeriod,
  onViewAllocation,
  onDuplicatePeriod,
}) => {
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  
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
          title={`Heat billing – ${buildingName}`}
          subtitle="Manage yearly heat billing periods for this building"
          action={
            <Button onClick={onNewPeriod} variant="primary">
              <Plus className="w-4 h-4 mr-2 inline" />
              New billing period
            </Button>
          }
        />
        
        {periods.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg
                className="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No billing periods yet
            </h3>
            <p className="text-gray-600 mb-6">
              Create your first billing period to start managing heat costs
            </p>
            <Button onClick={onNewPeriod} variant="primary">
              <Plus className="w-4 h-4 mr-2 inline" />
              Create first period
            </Button>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Period</TableCell>
                <TableCell header>Status</TableCell>
                <TableCell header align="right">Total Cost</TableCell>
                <TableCell header>Fixed / Variable Split</TableCell>
                <TableCell header align="center">Tenants Billed</TableCell>
                <TableCell header>Last Updated</TableCell>
                <TableCell header align="right">Actions</TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {periods.map((period) => (
                <TableRow key={period.id}>
                  <TableCell>
                    <div className="font-medium text-gray-900">
                      {formatDate(period.periodStart)} – {formatDate(period.periodEnd)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusVariant(period.status)}>
                      {getStatusLabel(period.status)}
                    </Badge>
                  </TableCell>
                  <TableCell align="right">
                    <span className="font-semibold">
                      {formatCurrency(period.totalCost)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-primary-600 h-full"
                          style={{ width: `${period.fixedSharePercent}%` }}
                        />
                      </div>
                      <span className="text-sm text-gray-600 whitespace-nowrap">
                        {period.fixedSharePercent}% / {period.variableSharePercent}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell align="center">
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary-100 text-primary-700 font-semibold text-sm">
                      {period.tenantsCount}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm text-gray-600">
                      {formatDateTime(period.lastUpdated)}
                    </span>
                  </TableCell>
                  <TableCell align="right">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => onEditPeriod(period.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={() => onViewAllocation(period.id)}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        title="View allocation"
                      >
                        <Eye className="w-4 h-4 text-gray-600" />
                      </button>
                      <div className="relative">
                        <button
                          onClick={() =>
                            setExpandedMenu(expandedMenu === period.id ? null : period.id)
                          }
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="More actions"
                        >
                          <MoreVertical className="w-4 h-4 text-gray-600" />
                        </button>
                        {expandedMenu === period.id && (
                          <>
                            <div
                              className="fixed inset-0 z-10"
                              onClick={() => setExpandedMenu(null)}
                            />
                            <div className="absolute right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-20">
                              <button
                                onClick={() => {
                                  onDuplicatePeriod(period.id);
                                  setExpandedMenu(null);
                                }}
                                className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center"
                              >
                                <Copy className="w-4 h-4 mr-2" />
                                Duplicate
                              </button>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </Card>
    </div>
  );
};

