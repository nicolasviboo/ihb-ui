# Quick Start Guide - Heat Billing Feature

## Installation & Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Feature Overview

### Main Entry Point
Click on **"Heat billing"** in the left sidebar (Receipt icon) to access the feature.

### User Flow

#### 1. Overview Page
- See all billing periods for the building
- Click **"+ New billing period"** to start creating a new period
- Or **Edit** an existing period
- Or **View allocation** to see results

#### 2. Create New Billing Period (5-Step Wizard)

**Step 1: Period & Cost**
- Set start and end date (e.g., 01.01.2024 - 31.12.2024)
- Enter total heat cost (e.g., CHF 24,300)
- Adjust fixed/variable split with slider (default: 40% / 60%)
- Optionally add cost breakdown
- Click **Continue**

**Step 2: Units & Tenants**
- Click **"+ Add Unit"** to add apartments
- For each unit:
  - Set name (e.g., "Apartment 1.1")
  - Set floor area in m² (e.g., 85)
  - Set floor number
- Expand each unit and click **"+ Add contract"**
- For each tenant:
  - Enter tenant name
  - Set move-in and move-out dates
  - Days charged are calculated automatically
- Click **Continue**

**Step 3: Meter Mapping**
- Review pre-populated meters (one per unit + common areas)
- For each meter:
  - Select assigned unit from dropdown
  - Or select "Common Area" for shared meters
  - Adjust weight if needed (usually 100%)
- All meters must be mapped (green checkmark)
- Click **Continue**

**Step 4: Consumption Data**
- Enter consumption units for each unit
- Values represent heat meter readings
- Total consumption is calculated automatically
- All units must have consumption > 0
- Click **Continue**

**Step 5: Review & Generate**
- Review all summary data:
  - Total cost, units, tenants, consumption
  - Cost distribution (fixed/variable)
  - Tenant allocation preview table
  - Period summary
- Click **"Generate Draft Allocation"**

#### 3. Allocation View
- See complete allocation table for all tenants
- Use search bar to find specific tenant or unit
- Filter by unit using dropdown
- Summary cards show totals
- Click any tenant row to see detailed breakdown

#### 4. Tenant Detail Drawer
- Opens from the right side
- Shows:
  - Total cost for that tenant
  - Visual donut chart of fixed/variable split
  - Fixed cost calculation details
  - Variable cost calculation details
  - Transparent formulas
  - Appeal information

## Mock Data

The application includes realistic mock data:
- **3 billing periods** (2023, 2024 finalized, 2024 draft)
- **5 sample units** with floor areas
- **12 tenants** with various contracts
- **Complete allocations** with realistic costs

## Key Features Demonstrated

### Calculation Logic
- **Fixed cost**: Based on floor area × occupancy days
- **Variable cost**: Based on consumption × occupancy days
- **Prorated for partial year**: Tenants moving in/out mid-year

### UX Highlights
- ✅ Progress indicator in wizard
- ✅ Validation at each step
- ✅ Visual feedback (donut charts, progress bars)
- ✅ Expandable sections
- ✅ Inline editing
- ✅ Search and filter
- ✅ Responsive design
- ✅ Accessible components

### Swiss Compliance
- Follows VHKA (heating cost allocation regulations)
- Transparent formulas
- Tenant appeal information
- Proper documentation

## Customization

### Change Building Name
Edit in `src/pages/heat-billing/index.tsx`:
```typescript
const buildingName = 'Your Building Name';
```

### Adjust Default Split
Edit in `src/components/heat-billing/wizard/Step1PeriodCost.tsx`:
```typescript
const [fixedShare, setFixedShare] = useState(40); // Change from 40
```

### Modify Colors
Edit `tailwind.config.js` to change the primary teal color.

### Add More Mock Data
Edit `src/data/mockData.ts` to add more periods, units, or tenants.

## Testing Scenarios

### Scenario 1: Full Year Tenant
1. Create period: 01.01.2024 - 31.12.2024
2. Add unit: 85 m²
3. Add tenant: Full year (366 days)
4. Enter consumption: 250 units
5. Generate and verify allocation

### Scenario 2: Mid-Year Move
1. Create period: 01.01.2024 - 31.12.2024
2. Add unit: 85 m²
3. Add two tenants:
   - Tenant A: 01.01 - 30.06 (182 days)
   - Tenant B: 01.07 - 31.12 (184 days)
4. Enter consumption: 250 units total
5. Verify both tenants get prorated costs

### Scenario 3: Multiple Units
1. Create period with total cost: CHF 24,300
2. Add 5 units with different sizes
3. Add 1 tenant per unit (full year)
4. Enter varying consumption per unit
5. Verify area-based vs consumption-based distribution

## Common Issues

### Issue: Wizard won't proceed
**Solution**: Check validation requirements:
- Step 1: All fields filled, cost > 0
- Step 2: At least one unit with contract
- Step 3: All meters mapped
- Step 4: All consumption values > 0

### Issue: Calculations seem wrong
**Solution**: Check the tenant detail drawer for formula breakdown. Verify:
- Days are calculated correctly
- Area shares add up to 100%
- Consumption shares add up to 100%

### Issue: Styles not loading
**Solution**: Make sure Tailwind is configured:
```bash
npm install -D tailwindcss postcss autoprefixer
```

## Next Steps

### For Development
1. Connect to real backend API
2. Add authentication
3. Implement role-based access
4. Add CSV export functionality
5. Add PDF generation for tenant letters
6. Connect to Viboo sensor data

### For Integration
1. Merge sidebar into existing app
2. Set up routing (`/heat-billing`)
3. Integrate with building topology API
4. Add to navigation flow
5. Test with real data

## Support

For questions about:
- **UI/UX**: Check component files in `src/components/`
- **Types**: Check `src/types/heat-billing.ts`
- **Calculations**: Check `Step5Review.tsx` and `TenantDetailDrawer.tsx`
- **Integration**: Check README.md section "Integration Notes"

---

**Built with**: React, Next.js, TypeScript, Tailwind CSS
**Version**: 1.0.0
**Date**: November 2025

