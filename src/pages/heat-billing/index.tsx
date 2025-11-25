import React, { useState } from 'react';
import { BillingPeriodsOverview } from '@/components/heat-billing/BillingPeriodsOverview';
import { BillingPeriodWizard } from '@/components/heat-billing/wizard/BillingPeriodWizard';
import { AllocationView } from '@/components/heat-billing/AllocationView';
import { TenantDetailDrawer } from '@/components/heat-billing/TenantDetailDrawer';
import { mockBillingPeriods, mockAllocations, mockUnits } from '@/data/mockData';
import { BillingPeriod, TenantAllocation, WizardData } from '@/types/heat-billing';

type View = 'overview' | 'wizard' | 'allocation';

export default function HeatBillingPage() {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [selectedPeriod, setSelectedPeriod] = useState<BillingPeriod | null>(null);
  const [selectedAllocation, setSelectedAllocation] = useState<TenantAllocation | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [periods, setPeriods] = useState(mockBillingPeriods);
  
  const buildingName = 'Altes Dorfschulhaus';
  const buildingId = 'building-1';
  
  const handleNewPeriod = () => {
    setSelectedPeriod(null);
    setCurrentView('wizard');
  };
  
  const handleEditPeriod = (periodId: string) => {
    const period = periods.find((p) => p.id === periodId);
    if (period) {
      setSelectedPeriod(period);
      setCurrentView('wizard');
    }
  };
  
  const handleViewAllocation = (periodId: string) => {
    const period = periods.find((p) => p.id === periodId);
    if (period) {
      setSelectedPeriod(period);
      setCurrentView('allocation');
    }
  };
  
  const handleDuplicatePeriod = (periodId: string) => {
    const period = periods.find((p) => p.id === periodId);
    if (period) {
      const newPeriod: BillingPeriod = {
        ...period,
        id: `period-${Date.now()}`,
        status: 'draft',
        lastUpdated: new Date(),
      };
      setPeriods([newPeriod, ...periods]);
    }
  };
  
  const handleWizardComplete = (data: WizardData) => {
    // In a real app, this would save to backend
    console.log('Wizard completed with data:', data);
    
    // Create or update period
    const newPeriod: BillingPeriod = {
      id: selectedPeriod?.id || `period-${Date.now()}`,
      buildingId,
      buildingName,
      periodStart: data.periodStart!,
      periodEnd: data.periodEnd!,
      status: 'draft',
      totalCost: data.totalCost!,
      fixedSharePercent: data.fixedSharePercent!,
      variableSharePercent: data.variableSharePercent!,
      tenantsCount: data.units?.reduce((sum, u) => sum + u.contracts.length, 0) || 0,
      lastUpdated: new Date(),
      costBreakdown: data.costBreakdown,
    };
    
    if (selectedPeriod) {
      // Update existing
      setPeriods(periods.map((p) => (p.id === selectedPeriod.id ? newPeriod : p)));
    } else {
      // Add new
      setPeriods([newPeriod, ...periods]);
    }
    
    // Go to allocation view
    setSelectedPeriod(newPeriod);
    setCurrentView('allocation');
  };
  
  const handleWizardCancel = () => {
    setCurrentView('overview');
    setSelectedPeriod(null);
  };
  
  const handleBackToOverview = () => {
    setCurrentView('overview');
    setSelectedPeriod(null);
  };
  
  const handleTenantClick = (allocation: TenantAllocation) => {
    setSelectedAllocation(allocation);
    setIsDrawerOpen(true);
  };
  
  const totalArea = mockUnits.reduce((sum, u) => sum + u.floorArea, 0);
  const totalConsumption = mockAllocations.reduce((sum, a) => sum + a.consumption, 0);
  
  return (
    <>
      {currentView === 'overview' && (
        <BillingPeriodsOverview
          buildingName={buildingName}
          periods={periods}
          onNewPeriod={handleNewPeriod}
          onEditPeriod={handleEditPeriod}
          onViewAllocation={handleViewAllocation}
          onDuplicatePeriod={handleDuplicatePeriod}
        />
      )}
      
      {currentView === 'wizard' && (
        <BillingPeriodWizard
          buildingId={buildingId}
          buildingName={buildingName}
          initialData={
            selectedPeriod
              ? {
                  periodId: selectedPeriod.id,
                  periodStart: selectedPeriod.periodStart,
                  periodEnd: selectedPeriod.periodEnd,
                  totalCost: selectedPeriod.totalCost,
                  fixedSharePercent: selectedPeriod.fixedSharePercent,
                  variableSharePercent: selectedPeriod.variableSharePercent,
                  costBreakdown: selectedPeriod.costBreakdown,
                  units: mockUnits,
                }
              : {}
          }
          onComplete={handleWizardComplete}
          onCancel={handleWizardCancel}
        />
      )}
      
      {currentView === 'allocation' && selectedPeriod && (
        <AllocationView
          period={selectedPeriod}
          allocations={mockAllocations}
          onTenantClick={handleTenantClick}
          onBack={handleBackToOverview}
        />
      )}
      
      <TenantDetailDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        allocation={selectedAllocation}
        period={selectedPeriod!}
        totalArea={totalArea}
        totalConsumption={totalConsumption}
      />
    </>
  );
}

