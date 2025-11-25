import React, { useState } from 'react';
import { Sidebar } from '@/components/sidebar/Sidebar';
import HeatBillingPage from './heat-billing';

export default function Home() {
  const [activeItem, setActiveItem] = useState('heat-billing');
  
  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeItem={activeItem} onItemClick={setActiveItem} />
      
      <main className="flex-1 overflow-y-auto">
        {/* Building Selector (simulated) */}
        <div className="bg-primary-600 text-white px-8 py-4 flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Building:</span>
            <select className="bg-white/20 text-white border border-white/30 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-white/50">
              <option>Altes Dorfschulhaus</option>
              <option>Neubau Zentrum</option>
              <option>Schulhaus Nord</option>
            </select>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Location:</span>
            <span className="text-sm">Fehraltorf, Switzerland</span>
          </div>
        </div>
        
        {/* Content */}
        {activeItem === 'heat-billing' && <HeatBillingPage />}
        
        {activeItem !== 'heat-billing' && (
          <div className="p-8">
            <div className="max-w-4xl mx-auto text-center py-20">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {activeItem.charAt(0).toUpperCase() + activeItem.slice(1)} Page
              </h1>
              <p className="text-lg text-gray-600">
                This is a placeholder for the {activeItem} section.
              </p>
              <p className="text-sm text-gray-500 mt-4">
                Click on "Heat billing" in the sidebar to see the new feature.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

