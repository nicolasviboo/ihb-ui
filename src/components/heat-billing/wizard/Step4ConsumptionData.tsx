import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Badge } from '../../ui/Badge';
import { Input } from '../../ui/Input';
import { Upload, CheckCircle2, XCircle } from 'lucide-react';
import { WizardData, UnitConsumption } from '@/types/heat-billing';

interface Step4Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

export const Step4ConsumptionData: React.FC<Step4Props> = ({ data, onChange }) => {
  const [consumptionData, setConsumptionData] = useState<UnitConsumption[]>(
    data.consumptionData || generateDefaultConsumption(data)
  );
  
  const updateConsumption = (unitId: string, consumption: number) => {
    const updated = consumptionData.map((c) =>
      c.unitId === unitId ? { ...c, consumption } : c
    );
    setConsumptionData(updated);
    onChange({ consumptionData: updated });
  };
  
  const totalConsumption = consumptionData.reduce((sum, c) => sum + c.consumption, 0);
  const validEntries = consumptionData.filter((c) => c.consumption > 0).length;
  const allValid = validEntries === consumptionData.length;
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Consumption Data</h2>
        <p className="text-gray-600">
          Enter consumption readings for each unit (manually or import from CSV)
        </p>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card padding="sm">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Total Units</p>
            <p className="text-3xl font-bold text-gray-900">{consumptionData.length}</p>
          </div>
        </Card>
        <Card padding="sm">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Total Consumption</p>
            <p className="text-3xl font-bold text-primary-600">{totalConsumption}</p>
            <p className="text-xs text-gray-500 mt-1">units</p>
          </div>
        </Card>
        <Card padding="sm">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Data Complete</p>
            <p className="text-3xl font-bold text-gray-900">
              {validEntries}/{consumptionData.length}
            </p>
          </div>
        </Card>
      </div>
      
      {/* Import Option */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-900 mb-1">Import from CSV</h3>
            <p className="text-sm text-gray-600">
              Upload a CSV file with consumption data (optional)
            </p>
          </div>
          <Button variant="outline" disabled>
            <Upload className="w-4 h-4 mr-2" />
            Import CSV
          </Button>
        </div>
      </Card>
      
      {/* Manual Entry Table */}
      <Card>
        <div className="mb-4">
          <h3 className="font-medium text-gray-900 mb-1">Manual Entry</h3>
          <p className="text-sm text-gray-600">
            Enter consumption readings for each unit below
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Unit
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Area (m²)
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Consumption (units)
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Source
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {consumptionData.map((item) => {
                const unit = data.units?.find((u) => u.id === item.unitId);
                const isValid = item.consumption > 0;
                
                return (
                  <tr key={item.unitId} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-900">{item.unitName}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-600">{unit?.floorArea || 0} m²</span>
                    </td>
                    <td className="px-6 py-4">
                      <Input
                        type="number"
                        value={item.consumption || ''}
                        onChange={(e) =>
                          updateConsumption(item.unitId, parseFloat(e.target.value) || 0)
                        }
                        placeholder="0"
                        min="0"
                        className="w-32"
                      />
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="default" size="sm">
                        {item.source}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-center">
                      {isValid ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 inline" />
                      ) : (
                        <XCircle className="w-5 h-5 text-gray-300 inline" />
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-gray-50 border-t border-gray-200">
              <tr>
                <td className="px-6 py-4 font-semibold text-gray-900" colSpan={2}>
                  Total
                </td>
                <td className="px-6 py-4 font-semibold text-gray-900">
                  {totalConsumption} units
                </td>
                <td colSpan={2}></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
      
      {/* Validation */}
      {allValid ? (
        <div className="flex items-start space-x-3 p-4 bg-green-50 border border-green-200 rounded-lg">
          <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-green-900">All consumption data entered</h4>
            <p className="text-sm text-green-700 mt-1">
              Total consumption: {totalConsumption} units across {consumptionData.length} units
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-start space-x-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <XCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-900">Incomplete consumption data</h4>
            <p className="text-sm text-yellow-700 mt-1">
              Please enter consumption values for all {consumptionData.length - validEntries}{' '}
              remaining unit(s)
            </p>
          </div>
        </div>
      )}
      
      {/* Info Box */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">About Consumption Units</h4>
        <p className="text-sm text-blue-700">
          Consumption units are typically readings from heat cost allocators (HCA) or heat meters
          installed in each unit. These readings represent the relative heat consumption and are
          used to calculate the variable portion of the heating costs.
        </p>
      </div>
    </div>
  );
};

// Generate default consumption data from units
function generateDefaultConsumption(data: WizardData): UnitConsumption[] {
  return (
    data.units?.map((unit) => ({
      unitId: unit.id,
      unitName: unit.name,
      consumption: 0,
      source: 'manual' as const,
    })) || []
  );
}

