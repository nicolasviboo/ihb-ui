import React from 'react';
import {
  LayoutDashboard,
  Settings,
  Monitor,
  AlertTriangle,
  Activity,
  FileText,
  CreditCard,
  Building2,
  Receipt,
  HelpCircle,
} from 'lucide-react';
import { SidebarItem } from './SidebarItem';

interface SidebarProps {
  activeItem?: string;
  onItemClick?: (item: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeItem = 'dashboard',
  onItemClick,
}) => {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="text-3xl font-bold">
            <span className="text-gray-700">vi</span>
            <span className="text-yellow-500">boo</span>
          </div>
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <SidebarItem
          icon={LayoutDashboard}
          label="Dashboard"
          active={activeItem === 'dashboard'}
          onClick={() => onItemClick?.('dashboard')}
        />
        <SidebarItem
          icon={Settings}
          label="Settings"
          active={activeItem === 'settings'}
          onClick={() => onItemClick?.('settings')}
        />
        <SidebarItem
          icon={Monitor}
          label="Monitoring"
          active={activeItem === 'monitoring'}
          onClick={() => onItemClick?.('monitoring')}
        />
        <SidebarItem
          icon={AlertTriangle}
          label="Alerts"
          active={activeItem === 'alerts'}
          badge={2}
          onClick={() => onItemClick?.('alerts')}
        />
        <SidebarItem
          icon={Activity}
          label="Diagnostics"
          active={activeItem === 'diagnostics'}
          onClick={() => onItemClick?.('diagnostics')}
        />
        <SidebarItem
          icon={FileText}
          label="Report"
          active={activeItem === 'report'}
          onClick={() => onItemClick?.('report')}
        />
        <SidebarItem
          icon={CreditCard}
          label="Subscriptions"
          active={activeItem === 'subscriptions'}
          onClick={() => onItemClick?.('subscriptions')}
        />
        <SidebarItem
          icon={Building2}
          label="Building information"
          active={activeItem === 'building'}
          onClick={() => onItemClick?.('building')}
        />
        
        {/* Heat Billing - NEW */}
        <div className="pt-2 mt-2 border-t border-gray-200">
          <SidebarItem
            icon={Receipt}
            label="Heat billing"
            active={activeItem === 'heat-billing'}
            onClick={() => onItemClick?.('heat-billing')}
          />
        </div>
      </nav>
      
      {/* Help */}
      <div className="p-4 border-t border-gray-200">
        <SidebarItem
          icon={HelpCircle}
          label="Help"
          active={activeItem === 'help'}
          onClick={() => onItemClick?.('help')}
        />
        <div className="mt-4 text-xs text-gray-500 text-center">
          © 2025 viboo | Powered by viboo
        </div>
      </div>
    </aside>
  );
};

