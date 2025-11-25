import React, { useState, useEffect } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { Input } from '../../ui/Input';
import { Badge } from '../../ui/Badge';
import { Plus, Trash2, ChevronDown, ChevronRight, Home, Square, Building2 } from 'lucide-react';
import { WizardData, Unit, TenantContract, Room } from '@/types/heat-billing';
import { formatDate, calculateDaysBetween } from '@/utils/formatting';
import { mockBuildingTopology, getAllRooms } from '@/data/buildingTopology';

interface Step2Props {
  data: WizardData;
  onChange: (data: Partial<WizardData>) => void;
}

export const Step2UnitsTenants: React.FC<Step2Props> = ({ data, onChange }) => {
  const [units, setUnits] = useState<Unit[]>(data.units || []);
  const [expandedUnits, setExpandedUnits] = useState<Set<string>>(new Set());
  const [availableRooms, setAvailableRooms] = useState<Room[]>([]);
  const [showRoomSelector, setShowRoomSelector] = useState<string | null>(null);
  const [manualRoomCounter, setManualRoomCounter] = useState(1);
  
  // Initialize available rooms from topology
  useEffect(() => {
    const allRooms = getAllRooms(mockBuildingTopology);
    const assignedRoomIds = new Set(
      units.flatMap((u) => u.roomIds || [])
    );
    
    const unassigned = allRooms.map((room) => ({
      ...room,
      assignedToUnit: assignedRoomIds.has(room.id) ? 'assigned' : undefined,
    }));
    
    setAvailableRooms(unassigned);
  }, [units]);
  
  const toggleUnit = (unitId: string) => {
    const newExpanded = new Set(expandedUnits);
    if (newExpanded.has(unitId)) {
      newExpanded.delete(unitId);
    } else {
      newExpanded.add(unitId);
    }
    setExpandedUnits(newExpanded);
  };
  
  const addUnit = () => {
    const newUnit: Unit = {
      id: `unit-${Date.now()}`,
      name: `Apartment ${units.length + 1}`,
      floorArea: 0,
      floor: 1,
      contracts: [],
      roomIds: [],
    };
    const updatedUnits = [...units, newUnit];
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
    setExpandedUnits(new Set([...expandedUnits, newUnit.id]));
  };
  
  const updateUnit = (unitId: string, updates: Partial<Unit>) => {
    const updatedUnits = units.map((u) =>
      u.id === unitId ? { ...u, ...updates } : u
    );
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const removeUnit = (unitId: string) => {
    const updatedUnits = units.filter((u) => u.id !== unitId);
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const assignRoomToUnit = (unitId: string, roomId: string) => {
    const room = availableRooms.find((r) => r.id === roomId);
    if (!room) return;
    
    const updatedUnits = units.map((u) => {
      if (u.id === unitId) {
        // Check if room is already assigned to this unit
        if ((u.roomIds || []).includes(roomId)) {
          return u; // Don't add duplicate
        }
        
        const roomIds = [...(u.roomIds || []), roomId];
        const floorArea = roomIds.reduce((sum, id) => {
          const r = availableRooms.find((room) => room.id === id);
          return sum + (r?.area || 0);
        }, 0);
        
        return {
          ...u,
          roomIds,
          floorArea,
          floor: room.floor,
        };
      }
      return u;
    });
    
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const removeRoomFromUnit = (unitId: string, roomId: string) => {
    const updatedUnits = units.map((u) => {
      if (u.id === unitId) {
        const roomIds = (u.roomIds || []).filter((id) => id !== roomId);
        const floorArea = roomIds.reduce((sum, id) => {
          const r = availableRooms.find((room) => room.id === id);
          return sum + (r?.area || 0);
        }, 0);
        
        return {
          ...u,
          roomIds,
          floorArea,
        };
      }
      return u;
    });
    
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const addManualRoom = (unitId: string) => {
    const newRoom: Room = {
      id: `room-manual-${Date.now()}`,
      name: `Custom Room ${manualRoomCounter}`,
      area: 0,
      floor: units.find((u) => u.id === unitId)?.floor || 1,
      meters: [],
      assignedToUnit: unitId,
    };
    
    setAvailableRooms([...availableRooms, newRoom]);
    assignRoomToUnit(unitId, newRoom.id);
    setManualRoomCounter(manualRoomCounter + 1);
  };
  
  const updateRoomArea = (roomId: string, area: number) => {
    const updatedRooms = availableRooms.map((r) =>
      r.id === roomId ? { ...r, area } : r
    );
    setAvailableRooms(updatedRooms);
    
    // Recalculate unit areas
    const updatedUnits = units.map((u) => ({
      ...u,
      floorArea: (u.roomIds || []).reduce((sum, id) => {
        const room = updatedRooms.find((r) => r.id === id);
        return sum + (room?.area || 0);
      }, 0),
    }));
    
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const addContract = (unitId: string) => {
    const newContract: TenantContract = {
      id: `contract-${Date.now()}`,
      tenantName: '',
      moveIn: data.periodStart || new Date(),
      moveOut: data.periodEnd,
      daysCharged: 0,
    };
    
    const updatedUnits = units.map((u) => {
      if (u.id === unitId) {
        const contracts = [...u.contracts, newContract];
        return { ...u, contracts };
      }
      return u;
    });
    
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const updateContract = (
    unitId: string,
    contractId: string,
    updates: Partial<TenantContract>
  ) => {
    const updatedUnits = units.map((u) => {
      if (u.id === unitId) {
        const contracts = u.contracts.map((c) => {
          if (c.id === contractId) {
            const updated = { ...c, ...updates };
            if (updated.moveIn && updated.moveOut) {
              updated.daysCharged = calculateDaysBetween(updated.moveIn, updated.moveOut);
            }
            return updated;
          }
          return c;
        });
        return { ...u, contracts };
      }
      return u;
    });
    
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const removeContract = (unitId: string, contractId: string) => {
    const updatedUnits = units.map((u) => {
      if (u.id === unitId) {
        return { ...u, contracts: u.contracts.filter((c) => c.id !== contractId) };
      }
      return u;
    });
    
    setUnits(updatedUnits);
    onChange({ units: updatedUnits });
  };
  
  const getUnitRooms = (unit: Unit): Room[] => {
    return (unit.roomIds || [])
      .map((id) => availableRooms.find((r) => r.id === id))
      .filter((r): r is Room => r !== undefined);
  };
  
  const getAvailableRoomsForSelection = (unitId: string): Room[] => {
    const assignedRoomIds = new Set(
      units.flatMap((u) => u.roomIds || [])
    );
    return availableRooms.filter((r) => !assignedRoomIds.has(r.id));
  };
  
  const isRoomInUnit = (unitId: string, roomId: string): boolean => {
    const unit = units.find((u) => u.id === unitId);
    return (unit?.roomIds || []).includes(roomId);
  };
  
  const isRoomManual = (roomId: string): boolean => {
    return roomId.startsWith('room-manual-');
  };
  
  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Units & Tenants</h2>
        <p className="text-gray-600">
          Build apartments from rooms in your building and assign tenant contracts
        </p>
      </div>
      
      <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
        {units.map((unit) => {
          const isExpanded = expandedUnits.has(unit.id);
          const unitRooms = getUnitRooms(unit);
          
          return (
            <Card key={unit.id} padding="none" className="bg-white border-2 border-gray-200">
              <div className="p-4 border-b border-gray-200 bg-gray-50">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => toggleUnit(unit.id)}
                    className="flex items-center space-x-3 flex-1 text-left hover:opacity-75 transition-opacity"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-600 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-semibold text-gray-900 text-base">{unit.name}</h3>
                        <Badge variant="info" size="sm">
                          {unitRooms.length} room{unitRooms.length !== 1 ? 's' : ''}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mt-0.5">
                        {unit.floorArea.toFixed(1)} m² • Floor {unit.floor} • {unit.contracts.length} contract(s)
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => removeUnit(unit.id)}
                    className="p-2 hover:bg-red-100 rounded-lg transition-colors ml-2"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </button>
                </div>
              </div>
              
              {isExpanded && (
                <div className="p-4 space-y-4 bg-white">
                  {/* Unit Details */}
                  <div>
                    <h4 className="font-medium text-gray-900 mb-3">Apartment Information</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <Input
                        label="Apartment Name"
                        value={unit.name}
                        onChange={(e) => updateUnit(unit.id, { name: e.target.value })}
                        placeholder="Apartment 1.1"
                      />
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">
                          Total Floor Area (m²)
                        </label>
                        <div className="px-4 py-2.5 bg-gray-100 border border-gray-300 rounded-lg">
                          <span className="text-gray-900 font-medium">
                            {unit.floorArea.toFixed(1)} m²
                          </span>
                          <span className="text-xs text-gray-500 ml-2">(auto-calculated)</span>
                        </div>
                      </div>
                      <Input
                        label="Floor"
                        type="number"
                        value={unit.floor}
                        onChange={(e) =>
                          updateUnit(unit.id, { floor: parseInt(e.target.value) || 1 })
                        }
                        placeholder="1"
                      />
                    </div>
                  </div>
                  
                  {/* Rooms */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">Rooms in this Apartment</h4>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => addManualRoom(unit.id)}
                        >
                          <Plus className="w-3 h-3 mr-1" />
                          Add custom room
                        </Button>
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => setShowRoomSelector(showRoomSelector === unit.id ? null : unit.id)}
                        >
                          <Home className="w-3 h-3 mr-1" />
                          Select from building
                        </Button>
                      </div>
                    </div>
                    
                    {/* Room Selector */}
                    {showRoomSelector === unit.id && (
                      <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h5 className="text-sm font-semibold text-gray-900 mb-3">
                          Available Rooms in Building
                        </h5>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                          {getAvailableRoomsForSelection(unit.id).length === 0 ? (
                            <p className="text-sm text-gray-500 col-span-full text-center py-4">
                              All rooms are assigned
                            </p>
                          ) : (
                            getAvailableRoomsForSelection(unit.id).map((room) => {
                              const isSelected = isRoomInUnit(unit.id, room.id);
                              return (
                                <button
                                  key={room.id}
                                  onClick={() => {
                                    assignRoomToUnit(unit.id, room.id);
                                  }}
                                  className={`
                                    px-3 py-2 rounded-lg transition-all text-left
                                    ${
                                      isSelected
                                        ? 'bg-primary-100 border-2 border-primary-500'
                                        : 'bg-white border border-gray-300 hover:border-primary-500 hover:bg-primary-50'
                                    }
                                  `}
                                  disabled={isRoomManual(room.id) || isSelected}
                                >
                                  <div className="flex items-center space-x-2">
                                    {isSelected ? (
                                      <div className="w-4 h-4 bg-primary-600 rounded flex items-center justify-center flex-shrink-0">
                                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                      </div>
                                    ) : (
                                      <Square className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                    )}
                                    <div>
                                      <p className={`text-sm font-medium ${isSelected ? 'text-primary-900' : 'text-gray-900'}`}>
                                        {room.name}
                                      </p>
                                      <p className="text-xs text-gray-500">
                                        {room.area} m² • Floor {room.floor}
                                      </p>
                                    </div>
                                  </div>
                                </button>
                              );
                            })
                          )}
                        </div>
                      </div>
                    )}
                    
                    {/* Assigned Rooms */}
                    {unitRooms.length === 0 ? (
                      <div className="text-center py-6 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                        <Square className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                        <p className="text-sm text-gray-600">No rooms assigned yet</p>
                        <p className="text-xs text-gray-500 mt-1">
                          Click "Select from building" to add rooms
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {unitRooms.map((room) => (
                          <div
                            key={room.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200"
                          >
                            <div className="flex items-center space-x-3 flex-1">
                              <Square className="w-4 h-4 text-gray-400 flex-shrink-0" />
                              <div className="flex-1">
                                <p className="font-medium text-gray-900 text-sm">{room.name}</p>
                                <p className="text-xs text-gray-500">
                                  Floor {room.floor}
                                  {isRoomManual(room.id) && ' • Custom room'}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <input
                                type="number"
                                value={room.area}
                                onChange={(e) =>
                                  updateRoomArea(room.id, parseFloat(e.target.value) || 0)
                                }
                                className="w-20 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary-500"
                                placeholder="0"
                                min="0"
                                step="0.1"
                              />
                              <span className="text-sm text-gray-600">m²</span>
                            </div>
                            <button
                              onClick={() => removeRoomFromUnit(unit.id, room.id)}
                              className="p-1.5 hover:bg-red-100 rounded transition-colors ml-2"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-600" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  {/* Tenant Contracts */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-medium text-gray-900">Tenant Contracts</h4>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => addContract(unit.id)}
                      >
                        <Plus className="w-3 h-3 mr-1" />
                        Add contract
                      </Button>
                    </div>
                    
                    {unit.contracts.length === 0 ? (
                      <div className="text-center py-8 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600">No contracts added yet</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {unit.contracts.map((contract) => (
                          <div
                            key={contract.id}
                            className="p-4 bg-gray-50 rounded-lg space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <Input
                                label="Tenant Name"
                                value={contract.tenantName}
                                onChange={(e) =>
                                  updateContract(unit.id, contract.id, {
                                    tenantName: e.target.value,
                                  })
                                }
                                placeholder="Alice Müller"
                                className="flex-1 mr-4"
                              />
                              <button
                                onClick={() => removeContract(unit.id, contract.id)}
                                className="p-2 hover:bg-red-100 rounded-lg transition-colors mt-6"
                              >
                                <Trash2 className="w-4 h-4 text-red-600" />
                              </button>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                              <Input
                                label="Move In"
                                type="date"
                                value={formatDateInput(contract.moveIn)}
                                onChange={(e) =>
                                  updateContract(unit.id, contract.id, {
                                    moveIn: new Date(e.target.value),
                                  })
                                }
                              />
                              <Input
                                label="Move Out"
                                type="date"
                                value={
                                  contract.moveOut ? formatDateInput(contract.moveOut) : ''
                                }
                                onChange={(e) =>
                                  updateContract(unit.id, contract.id, {
                                    moveOut: e.target.value
                                      ? new Date(e.target.value)
                                      : undefined,
                                  })
                                }
                              />
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                                  Days Charged
                                </label>
                                <div className="px-4 py-2.5 bg-white border border-gray-300 rounded-lg">
                                  <span className="text-gray-900 font-medium">
                                    {contract.daysCharged}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
      
      {units.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <div className="mb-4">
            <Home className="w-12 h-12 mx-auto text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No apartments created yet</h3>
          <p className="text-gray-600 mb-6">
            Create your first apartment and select rooms from your building
          </p>
          <Button onClick={addUnit} variant="primary">
            <Plus className="w-4 h-4 mr-2" />
            Add Apartment
          </Button>
        </div>
      ) : (
        <div className="pt-2">
          <Button onClick={addUnit} variant="primary" className="w-full">
            <Plus className="w-4 h-4 mr-2" />
            Add Apartment
          </Button>
        </div>
      )}
    </div>
  );
};

function formatDateInput(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
