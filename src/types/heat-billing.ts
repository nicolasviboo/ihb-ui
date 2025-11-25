// Core types for Heat Billing feature

export type BillingPeriodStatus = 'draft' | 'ready' | 'finalized';
export type ConsumptionSource = 'manual' | 'viboo' | 'imported';

export interface BillingPeriod {
  id: string;
  buildingId: string;
  buildingName: string;
  periodStart: Date;
  periodEnd: Date;
  status: BillingPeriodStatus;
  totalCost: number;
  fixedSharePercent: number;
  variableSharePercent: number;
  tenantsCount: number;
  lastUpdated: Date;
  costBreakdown?: CostBreakdown;
}

export interface CostBreakdown {
  energyCost: number;
  meteringServiceCost: number;
  maintenanceCost: number;
  otherCosts: number;
}

export interface Unit {
  id: string;
  name: string;
  floorArea: number; // m²
  floor: number;
  contracts: TenantContract[];
  areaChanges?: AreaChange[];
  roomIds?: string[]; // IDs of rooms that belong to this unit
}

export interface AreaChange {
  effectiveFrom: Date;
  newArea: number;
}

export interface TenantContract {
  id: string;
  tenantName: string;
  moveIn: Date;
  moveOut?: Date;
  daysCharged: number;
}

export interface Meter {
  id: string;
  name: string;
  type: 'radiator' | 'heat' | 'water' | 'common';
  roomId?: string;
  roomName?: string;
}

export interface MeterMapping {
  meterId: string;
  meterName: string;
  unitId: string;
  unitName: string;
  weight: number; // percentage 0-100
  isMapped: boolean;
}

export interface UnitConsumption {
  unitId: string;
  unitName: string;
  consumption: number;
  source: ConsumptionSource;
}

export interface TenantAllocation {
  id: string;
  tenantName: string;
  unitId: string;
  unitName: string;
  days: number;
  totalDays: number;
  fixedCost: number;
  variableCost: number;
  totalCost: number;
  areaShare: number; // percentage
  consumptionShare: number; // percentage
  consumption: number;
}

export interface AllocationDetail {
  tenant: TenantAllocation;
  calculation: {
    effectiveDays: number;
    totalDaysInPeriod: number;
    areaShare: number;
    consumptionUnits: number;
    totalConsumption: number;
    fixedFormula: string;
    variableFormula: string;
  };
}

// Wizard state management
export interface WizardData {
  step: number;
  periodId?: string;
  // Step 1
  periodStart?: Date;
  periodEnd?: Date;
  totalCost?: number;
  fixedSharePercent?: number;
  variableSharePercent?: number;
  costBreakdown?: CostBreakdown;
  // Step 2
  units?: Unit[];
  // Step 3
  meterMappings?: MeterMapping[];
  // Step 4
  consumptionData?: UnitConsumption[];
  // Step 5
  allocations?: TenantAllocation[];
}

// Building topology (from existing system)
export interface BuildingTopology {
  id: string;
  name: string;
  levels: Level[];
}

export interface Level {
  id: string;
  name: string;
  floor: number;
  zones: Zone[];
}

export interface Zone {
  id: string;
  name: string;
  rooms: Room[];
}

export interface Room {
  id: string;
  name: string;
  area: number;
  floor: number;
  meters: Meter[];
  assignedToUnit?: string; // ID of unit this room belongs to
}

