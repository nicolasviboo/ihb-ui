# Feature Update - Units & Tenants with Building Topology

## Major UX Improvement

### Previous Approach ❌
- Property managers had to manually create units from scratch
- No connection to existing building information
- Manual entry of floor areas
- No room-level detail

### New Approach ✅
- Property managers work with **actual building topology**
- **Select rooms** from existing building to compose apartments
- **Automatic floor area calculation** from rooms
- **Visual room management** for each apartment
- **Custom rooms** can be added if needed

## How It Works

### 1. Building Topology
**File**: `src/data/buildingTopology.ts`

Mock building structure with:
- **Levels** (Ground Floor, First Floor, etc.)
- **Zones** (groupings like "Apartment 1.1 area")
- **Rooms** (Living Room, Bedroom, Kitchen, etc.)
- Each room has: name, area (m²), floor number

In production, this would come from the existing "Building Information" backend.

### 2. Apartment Creation Flow

**Step 1: Create Apartment**
```
Click "+ Add Apartment"
→ New empty apartment card appears
```

**Step 2: Select Rooms**
```
Click "Select from building"
→ Shows all available rooms from topology
→ Click rooms to add them to apartment
→ Floor area auto-calculated
```

**Step 3: Add Custom Rooms** (optional)
```
Click "+ Add custom room"
→ Adds editable room
→ Enter area manually
→ Included in total calculation
```

**Step 4: Add Tenants**
```
Click "+ Add contract"
→ Enter tenant details
→ Move-in/move-out dates
→ Days automatically calculated
```

### 3. Key Features

**Automatic Calculations**
- ✅ Floor area = sum of all room areas
- ✅ Days charged = calculated from dates
- ✅ Floor number inherited from rooms

**Room Management**
- ✅ Visual list of rooms per apartment
- ✅ Remove rooms from apartment
- ✅ Add custom rooms with manual area
- ✅ See room source (topology vs custom)

**Visual Feedback**
- ✅ Badge showing room count per apartment
- ✅ Gray background for auto-calculated values
- ✅ Room selector with available rooms
- ✅ Clear distinction between assigned/unassigned rooms

**Smart Validation**
- ✅ Rooms can't be assigned to multiple apartments
- ✅ Shows "All rooms assigned" when none available
- ✅ Empty states with helpful guidance

## UI Components

### Apartment Card (Collapsed)
```
┌─────────────────────────────────────────┐
│ ▼ Apartment 1.1      [4 rooms]         │
│   69.0 m² • Floor 1 • 2 contract(s)    │
│                                    [×]  │
└─────────────────────────────────────────┘
```

### Apartment Card (Expanded)
```
┌─────────────────────────────────────────────────┐
│ ▼ Apartment 1.1      [4 rooms]            [×]  │
│   69.0 m² • Floor 1 • 2 contract(s)            │
├─────────────────────────────────────────────────┤
│ Apartment Information                           │
│ [Name Input]  [69.0 m² (auto)]  [Floor: 1]    │
│                                                 │
│ Rooms in this Apartment                         │
│ [+ Add custom room] [Select from building]     │
│                                                 │
│ ┌─────────────────────────────────────────┐   │
│ │ □ Living Room 1.1        28 m²     [×]  │   │
│ │ □ Bedroom 1.1            18 m²     [×]  │   │
│ │ □ Kitchen 1.1            15 m²     [×]  │   │
│ │ □ Bathroom 1.1            8 m²     [×]  │   │
│ └─────────────────────────────────────────┘   │
│                                                 │
│ Tenant Contracts        [+ Add contract]        │
│ [Contract details...]                           │
└─────────────────────────────────────────────────┘
```

### Room Selector
```
┌─────────────────────────────────────────┐
│ Available Rooms in Building             │
├─────────────────────────────────────────┤
│ [□ Living Room 2.1 - 26 m² • Floor 2]  │
│ [□ Bedroom 2.1 - 17 m² • Floor 2]      │
│ [□ Kitchen 2.1 - 14 m² • Floor 2]      │
└─────────────────────────────────────────┘
```

## Data Structure

### Type Updates
**File**: `src/types/heat-billing.ts`

**Unit** now includes:
```typescript
roomIds?: string[];  // IDs of rooms in this apartment
```

**Room** now includes:
```typescript
floor: number;              // Which floor
assignedToUnit?: string;    // Unit ID if assigned
```

### Mock Topology
**File**: `src/data/buildingTopology.ts`

Contains realistic building structure:
- Ground Floor (Lobby, Stairwell)
- First Floor (2 apartments, 4 rooms each)
- Second Floor (2 apartments, 4-5 rooms each)
- Third Floor (1 apartment, 4 rooms)

## Benefits

### For Property Managers
1. **Faster Setup**: Click rooms instead of manual entry
2. **Accuracy**: Floor areas from building data
3. **Flexibility**: Can add custom rooms
4. **Transparency**: See exactly which rooms are in each apartment
5. **Consistency**: Uses existing building information

### For Integration
1. **Backend Ready**: Designed to pull from Building Information API
2. **Extensible**: Easy to add drag-and-drop
3. **Maintainable**: Clear separation of topology data
4. **Flexible**: Supports custom rooms for special cases

## Files Modified/Created

```
src/
├── types/
│   └── heat-billing.ts                  [MODIFIED - added roomIds]
├── data/
│   ├── mockData.ts                      [MODIFIED - added roomIds to units]
│   └── buildingTopology.ts              [NEW - mock topology data]
├── components/
│   └── heat-billing/
│       └── wizard/
│           └── Step2UnitsTenants.tsx    [COMPLETELY REWRITTEN]
└── FEATURE_UPDATE.md                    [NEW - this file]
```

## Future Enhancements

### Potential Improvements
1. **Drag-and-Drop**: Drag rooms from list to apartment
2. **Visual Floor Plan**: Show building layout graphically
3. **Bulk Operations**: Select multiple rooms at once
4. **Room Filters**: Filter by floor, zone, or area
5. **Meter Display**: Show which meters are in each room
6. **Historical View**: See previous apartment configurations
7. **Room Templates**: Save common apartment layouts

### Backend Integration Points
1. `GET /api/buildings/:id/topology` - Fetch building structure
2. `GET /api/buildings/:id/rooms` - Get all rooms
3. `PUT /api/rooms/:id` - Update room (for custom rooms)
4. `POST /api/rooms` - Create custom room

## Testing

### Test Scenario 1: Standard Apartment
1. Click "+ Add Apartment"
2. Name it "Apartment 1.1"
3. Click "Select from building"
4. Click 4 rooms from First Floor
5. **Expected**: Floor area auto-calculated, floor set to 1

### Test Scenario 2: Custom Room
1. Create apartment
2. Click "+ Add custom room"
3. Enter area: 25 m²
4. **Expected**: Custom room added, total area updated

### Test Scenario 3: Room Removal
1. Create apartment with 4 rooms
2. Remove 1 room
3. **Expected**: Room back in available list, area recalculated

### Test Scenario 4: All Rooms Assigned
1. Create apartments and assign all rooms
2. Try to select more rooms
3. **Expected**: "All rooms are assigned" message

## Version

**Version**: 2.0.0
**Date**: November 25, 2025
**Status**: ✅ Major Feature Update Complete
**Breaking Changes**: Yes - Step 2 completely redesigned

---

This update transforms the heat billing workflow from manual data entry to an intelligent, building-aware system that leverages existing property information.

