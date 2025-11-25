# IHB UI - Heat Billing Feature

This is a standalone implementation of the Heat Billing feature for the IHB (Intelligent Heat Billing) application.

## Overview

The Heat Billing feature allows property managers to:
- Create and manage yearly heat billing periods
- Define units, tenants, and rental contracts
- Map meters to units
- Enter consumption data
- Calculate and view cost allocations
- Generate detailed billing reports for tenants

## Project Structure

```
src/
├── components/
│   ├── heat-billing/
│   │   ├── BillingPeriodsOverview.tsx    # Main overview page
│   │   ├── AllocationView.tsx            # Allocation results page
│   │   ├── TenantDetailDrawer.tsx        # Tenant detail drawer
│   │   └── wizard/
│   │       ├── BillingPeriodWizard.tsx   # Wizard container
│   │       ├── Step1PeriodCost.tsx       # Step 1: Period & Cost
│   │       ├── Step2UnitsTenants.tsx     # Step 2: Units & Tenants
│   │       ├── Step3MeterMapping.tsx     # Step 3: Meter Mapping
│   │       ├── Step4ConsumptionData.tsx  # Step 4: Consumption Data
│   │       └── Step5Review.tsx           # Step 5: Review & Generate
│   ├── sidebar/
│   │   ├── Sidebar.tsx                   # Main sidebar with Heat Billing item
│   │   └── SidebarItem.tsx               # Sidebar item component
│   └── ui/
│       ├── Button.tsx                    # Button component
│       ├── Card.tsx                      # Card component
│       ├── Input.tsx                     # Input component
│       ├── Badge.tsx                     # Badge component
│       ├── Table.tsx                     # Table components
│       ├── Drawer.tsx                    # Drawer component
│       ├── Slider.tsx                    # Slider component
│       ├── DonutChart.tsx                # Donut chart component
│       └── ProgressSteps.tsx             # Progress steps component
├── types/
│   └── heat-billing.ts                   # TypeScript type definitions
├── utils/
│   └── formatting.ts                     # Formatting utilities
├── data/
│   └── mockData.ts                       # Mock data for demonstration
├── pages/
│   ├── index.tsx                         # Main page with sidebar
│   ├── _app.tsx                          # Next.js app wrapper
│   └── heat-billing/
│       └── index.tsx                     # Heat billing main page
└── styles/
    └── globals.css                       # Global styles
```

## Features

### 1. Billing Periods Overview
- View all billing periods for a building
- Status indicators (Draft, Ready, Finalized)
- Quick actions (Edit, View allocation, Duplicate)
- Visual cost split display

### 2. Billing Period Wizard (5 Steps)

**Step 1: Period & Cost**
- Define billing period (start/end dates)
- Enter total heat cost
- Set fixed/variable split (with slider)
- Optional cost breakdown
- Visual donut chart

**Step 2: Units & Tenants**
- Add/edit units with floor area
- Manage tenant contracts per unit
- Support for multiple contracts per unit (move-ins/move-outs)
- Automatic days calculation
- Expandable/collapsible unit cards

**Step 3: Meter Mapping**
- Map meters to units
- Visual status indicators (mapped/unmapped)
- Support for common area meters
- Weight adjustment per meter
- Warning for unmapped meters

**Step 4: Consumption Data**
- Manual consumption entry per unit
- CSV import support (UI ready, backend integration needed)
- Validation indicators
- Total consumption summary
- Data completeness check

**Step 5: Review & Generate**
- Summary of all data
- Key metrics cards
- Cost distribution visualization
- Tenant allocation preview table
- Period summary
- Generate draft allocation button

### 3. Allocation View
- Complete allocation table
- Search and filter by tenant/unit
- Summary cards (total cost, fixed/variable, tenants)
- Export options (CSV, letters)
- Click to view tenant details

### 4. Tenant Detail Drawer
- Detailed cost breakdown
- Visual cost split (donut chart)
- Fixed cost calculation details
- Variable cost calculation details
- Transparent formulas
- Occupancy information
- Appeal information

## Technology Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date handling**: date-fns
- **Charts**: Recharts (optional, custom donut chart included)

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Usage

The application will start on `http://localhost:3000`. The sidebar includes a new "Heat billing" item (with Receipt icon) that navigates to the heat billing feature.

### Navigation Flow

1. **Overview** → Click "New billing period" or "Edit" on existing period
2. **Wizard Steps** → Complete all 5 steps with data entry
3. **Allocation View** → Review results, click tenant row
4. **Tenant Detail** → View detailed breakdown in drawer

## Integration Notes

### Backend Integration Points

The following areas need backend integration:

1. **API Endpoints**:
   - `GET /api/buildings/:id/billing-periods` - Fetch billing periods
   - `POST /api/buildings/:id/billing-periods` - Create billing period
   - `PUT /api/billing-periods/:id` - Update billing period
   - `GET /api/billing-periods/:id/allocations` - Fetch allocations
   - `POST /api/billing-periods/:id/generate` - Generate allocations

2. **Building Topology**:
   - Integrate with existing "Building information" backend
   - Fetch units, rooms, meters from topology API

3. **Consumption Data**:
   - Option A: Integrate with Viboo sensor data (ideal)
   - Option B: Manual entry (current implementation)
   - Option C: CSV import

4. **Role-Based Access**:
   - Show "Heat billing" only for users with "Property manager" role
   - Can be implemented in `Sidebar.tsx` with user context

### State Management

Currently using local React state. For production, consider:
- React Context API for global state
- Redux or Zustand for complex state management
- React Query for server state management

### Data Persistence

Mock data is currently used (`src/data/mockData.ts`). Replace with:
- API calls to backend
- Proper error handling
- Loading states
- Optimistic updates

## Customization

### Colors
The primary teal color can be adjusted in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    // Adjust these values
    600: '#14b8a6',
    700: '#0d9488',
    // ...
  }
}
```

### Formulas
Cost allocation formulas are in `Step5Review.tsx` and `TenantDetailDrawer.tsx`. Adjust according to Swiss regulations (VHKA) or client requirements.

### Building Selector
The building selector at the top is currently a mock. Integrate with your building management system.

## Testing

Recommended testing approach:
1. Unit tests for calculation functions (formulas)
2. Component tests for UI components
3. Integration tests for wizard flow
4. E2E tests for complete user journey

## License

Proprietary - IHB UI / Viboo

## Support

For questions or issues, contact the development team.

---

**Note**: This is a standalone feature implementation. Integration with the existing IHB UI application requires:
1. Merging the sidebar changes
2. Setting up proper routing
3. Connecting to backend APIs
4. Implementing authentication/authorization
5. Adding proper error handling and loading states

