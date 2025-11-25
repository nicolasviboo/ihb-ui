import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Badge } from '../../ui/Badge';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { WizardData, MeterMapping } from '@/types/heat-billing';

interface Step3Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

export const Step3MeterMapping: React.FC<Step3Props> = ({ data, onChange }) => {
  const [mappings, setMappings] = useState<MeterMapping[]>(
    data.meterMappings || generateDefaultMappings(data)
  );
  
  const updateMapping = (meterId: string, unitId: string) => {
    const updatedMappings = mappings.map((m) => {
      if (m.meterId === meterId) {
        const unit = data.units?.find((u) => u.id === unitId);
        return {
          ...m,
          unitId,
          unitName: unit?.name || '',
          isMapped: true,
        };
      }
      return m;
    });
    
    setMappings(updatedMappings);
    onChange({ meterMappings: updatedMappings });
  };
  
  const unmappedCount = mappings.filter((m) => !m.isMapped).length;
  const mappedCount = mappings.length - unmappedCount;
  
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">
          Meter / Topology Mapping
        </h2>
        <p className="text-gray-600">
          Confirm which meters are associated with which units
        </p>
      </div>
      
      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card padding="sm">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Total Meters</p>
            <p className="text-3xl font-bold text-gray-900">{mappings.length}</p>
          </div>
        </Card>
        <Card padding="sm">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Mapped</p>
            <p className="text-3xl font-bold text-green-600">{mappedCount}</p>
          </div>
        </Card>
        <Card padding="sm">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">Unmapped</p>
            <p className="text-3xl font-bold text-yellow-600">{unmappedCount}</p>
          </div>
        </Card>
      </div>
      
      {/* Alert for unmapped meters */}
      {unmappedCount > 0 && (
        <div className="flex items-start space-x-3 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-medium text-yellow-900">
              {unmappedCount} meter(s) not mapped
            </h4>
            <p className="text-sm text-yellow-700 mt-1">
              Please assign all meters to units or mark them as common areas
            </p>
          </div>
        </div>
      )}
      
      {/* Mapping Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Meter / Room
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Assigned Unit
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                  Weight
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {mappings.map((mapping) => (
                <tr key={mapping.meterId} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <span className="font-medium text-gray-900">{mapping.meterName}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="default" size="sm">
                      {mapping.meterId.includes('common') ? 'Common' : 'Heat'}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={mapping.unitId}
                      onChange={(e) => updateMapping(mapping.meterId, e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                      <option value="">Select unit...</option>
                      <option value="common">Common Area</option>
                      {data.units?.map((unit) => (
                        <option key={unit.id} value={unit.id}>
                          {unit.name}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      value={mapping.weight}
                      onChange={(e) => {
                        const weight = parseFloat(e.target.value) || 0;
                        const updatedMappings = mappings.map((m) =>
                          m.meterId === mapping.meterId ? { ...m, weight } : m
                        );
                        setMappings(updatedMappings);
                        onChange({ meterMappings: updatedMappings });
                      }}
                      min="0"
                      max="100"
                      className="w-20 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <span className="ml-2 text-gray-600">%</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {mapping.isMapped ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 inline" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-yellow-600 inline" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      {/* Info Box */}
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">About Meter Mapping</h4>
        <p className="text-sm text-blue-700">
          Each meter should be assigned to a unit. Meters in common areas (e.g., boiler room,
          corridors) can be assigned to "Common Area" and their costs will be distributed via
          the fixed share. The weight determines how much of the meter's reading counts (usually
          100%).
        </p>
      </div>
    </div>
  );
};

// Generate default mappings from units
function generateDefaultMappings(data: WizardData): MeterMapping[] {
  const mappings: MeterMapping[] = [];
  
  // Create a meter for each unit (simulated)
  data.units?.forEach((unit, index) => {
    mappings.push({
      meterId: `meter-${unit.id}`,
      meterName: `Meter ${index + 1} (${unit.name})`,
      unitId: unit.id,
      unitName: unit.name,
      weight: 100,
      isMapped: true,
    });
  });
  
  // Add some common area meters
  mappings.push({
    meterId: 'meter-common-boiler',
    meterName: 'Boiler Room',
    unitId: '',
    unitName: '',
    weight: 0,
    isMapped: false,
  });
  
  return mappings;
}

