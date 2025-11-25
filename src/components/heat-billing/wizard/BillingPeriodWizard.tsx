import React, { useState } from 'react';
import { Card } from '../../ui/Card';
import { Button } from '../../ui/Button';
import { ProgressSteps } from '../../ui/ProgressSteps';
import { Step1PeriodCost } from './Step1PeriodCost';
import { Step2UnitsTenants } from './Step2UnitsTenants';
import { Step3MeterMapping } from './Step3MeterMapping';
import { Step4ConsumptionData } from './Step4ConsumptionData';
import { Step5Review } from './Step5Review';
import { WizardData, BillingPeriod } from '@/types/heat-billing';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface BillingPeriodWizardProps {
  buildingId: string;
  buildingName: string;
  initialData?: Partial<WizardData>;
  onComplete: (data: WizardData) => void;
  onCancel: () => void;
}

const WIZARD_STEPS = [
  { label: 'Period & Cost', description: 'Define billing period' },
  { label: 'Units & Tenants', description: 'Setup units and contracts' },
  { label: 'Meter Mapping', description: 'Map meters to units' },
  { label: 'Consumption', description: 'Enter consumption data' },
  { label: 'Review', description: 'Review and generate' },
];

export const BillingPeriodWizard: React.FC<BillingPeriodWizardProps> = ({
  buildingId,
  buildingName,
  initialData = {},
  onComplete,
  onCancel,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardData, setWizardData] = useState<WizardData>({
    step: 1,
    ...initialData,
  });
  
  const updateWizardData = (updates: Partial<WizardData>) => {
    setWizardData((prev) => ({ ...prev, ...updates }));
  };
  
  const goToNextStep = () => {
    if (currentStep < WIZARD_STEPS.length) {
      setCurrentStep(currentStep + 1);
      setWizardData((prev) => ({ ...prev, step: currentStep + 1 }));
    }
  };
  
  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setWizardData((prev) => ({ ...prev, step: currentStep - 1 }));
    }
  };
  
  const handleGenerate = () => {
    onComplete(wizardData);
  };
  
  const canProceed = () => {
    switch (currentStep) {
      case 1:
        // Validate dates
        if (!wizardData.periodStart || !wizardData.periodEnd || !wizardData.totalCost) {
          return false;
        }
        // Check if end date is after start date (blocking error)
        if (wizardData.periodEnd <= wizardData.periodStart) {
          return false;
        }
        // Allow future dates (just show warning, don't block)
        return wizardData.totalCost > 0;
      case 2:
        return wizardData.units && wizardData.units.length > 0;
      case 3:
        return (
          wizardData.meterMappings &&
          wizardData.meterMappings.every((m) => m.isMapped)
        );
      case 4:
        return (
          wizardData.consumptionData &&
          wizardData.consumptionData.every((c) => c.consumption > 0)
        );
      case 5:
        return true;
      default:
        return false;
    }
  };
  
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <Card padding="lg" className="bg-white shadow-lg">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {wizardData.periodId ? 'Edit' : 'New'} Billing Period
          </h1>
          <p className="text-gray-600">{buildingName}</p>
        </div>
        
        {/* Progress Steps */}
        <ProgressSteps steps={WIZARD_STEPS} currentStep={currentStep} />
        
        {/* Step Content */}
        <div className="mt-8 bg-gray-50 p-6 rounded-lg">
          {currentStep === 1 && (
            <Step1PeriodCost data={wizardData} onChange={updateWizardData} />
          )}
          {currentStep === 2 && (
            <Step2UnitsTenants data={wizardData} onChange={updateWizardData} />
          )}
          {currentStep === 3 && (
            <Step3MeterMapping data={wizardData} onChange={updateWizardData} />
          )}
          {currentStep === 4 && (
            <Step4ConsumptionData data={wizardData} onChange={updateWizardData} />
          )}
          {currentStep === 5 && (
            <Step5Review data={wizardData} onGenerate={handleGenerate} />
          )}
        </div>
        
        {/* Navigation Buttons */}
        {currentStep < 5 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <Button
              variant="ghost"
              onClick={currentStep === 1 ? onCancel : goToPreviousStep}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              {currentStep === 1 ? 'Cancel' : 'Back'}
            </Button>
            
            <Button
              variant="primary"
              onClick={goToNextStep}
              disabled={!canProceed()}
            >
              Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
        
        {currentStep === 5 && (
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <Button variant="ghost" onClick={goToPreviousStep}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            
            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleGenerate}>
                Generate Draft Allocation
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

