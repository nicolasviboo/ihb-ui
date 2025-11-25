# Visibility Fix - Unit Breakdown

## Issue
Units in Step 2 (Units & Tenants) were not visible - appearing all white except on hover.

## Root Cause
- Insufficient contrast between card backgrounds and page background
- Card borders too subtle (gray-100)
- Card shadows too light (shadow-sm)
- No visual distinction between collapsed and expanded states

## Solutions Applied

### 1. Enhanced Card Component
**File**: `src/components/ui/Card.tsx`

- Changed border from `border-gray-100` to `border-gray-200` (more visible)
- Changed shadow from `shadow-sm` to `shadow-md` (more prominent)

### 2. Improved Unit Card Styling
**File**: `src/components/heat-billing/wizard/Step2UnitsTenants.tsx`

**Card Header**:
- Added `border-2 border-gray-200` to unit cards (stronger borders)
- Changed header background from white to `bg-gray-50` (visual separation)
- Changed border from `border-gray-100` to `border-gray-200`
- Made unit name `font-semibold` and larger (`text-base`)
- Made chevron icons darker (`text-gray-600` instead of `text-gray-400`)

**Expanded Content**:
- Explicitly set `bg-white` on expanded content area
- Better contrast with gray header

**Empty State**:
- Added prominent empty state with dashed border
- Icon, message, and primary CTA button
- Shows when no units are added

**Add Button**:
- Changed from `outline` to `primary` variant (more visible)
- Added top padding for separation

### 3. Enhanced Wizard Container
**File**: `src/components/heat-billing/wizard/BillingPeriodWizard.tsx`

**Page Background**:
- Added `bg-gray-50` to page wrapper
- Ensures contrast with white cards

**Main Card**:
- Added `shadow-lg` for more prominence
- Explicitly set `bg-white`

**Step Content Area**:
- Added `bg-gray-50` background with padding
- Creates visual separation between wizard chrome and step content
- Rounded corners for polish

### 4. Better Visual Hierarchy
**Added**:
- Header separator line with `border-b border-gray-200`
- Padding adjustments for better spacing
- Hover states for better interactivity feedback

## Before vs After

### Before (Issues):
```
❌ White on white - no contrast
❌ Borders barely visible
❌ No distinction between states
❌ Cards blend into background
```

### After (Fixed):
```
✅ Clear card boundaries with gray borders
✅ Visible shadows for depth
✅ Gray header vs white body
✅ Strong visual hierarchy
✅ Obvious hover states
✅ Prominent empty state
```

## Visual Design Changes

### Color Palette Used:
- **Page Background**: `bg-gray-50` (light gray)
- **Card Background**: `bg-white` (pure white)
- **Card Border**: `border-gray-200` (medium gray)
- **Card Shadow**: `shadow-md` (medium shadow)
- **Card Header**: `bg-gray-50` (light gray)
- **Text Primary**: `text-gray-900` (dark)
- **Text Secondary**: `text-gray-600` (medium)
- **Icons**: `text-gray-600` (medium)

### Typography:
- **Unit Name**: `font-semibold text-base` (more prominent)
- **Headers**: `font-semibold` (stronger hierarchy)

## Testing

### Visual Check:
1. ✅ Units clearly visible when added
2. ✅ Collapsed state shows name and summary
3. ✅ Expanded state shows all details
4. ✅ Empty state is prominent and actionable
5. ✅ Hover states provide feedback
6. ✅ Scrollbar visible with many units

### Contrast Ratios:
- Text on white: High contrast (WCAG AA+)
- Cards on gray background: Clear distinction
- Headers vs content: Visual separation

## Files Modified

```
src/
├── components/
│   ├── heat-billing/
│   │   └── wizard/
│   │       ├── Step2UnitsTenants.tsx     [MODIFIED]
│   │       └── BillingPeriodWizard.tsx   [MODIFIED]
│   └── ui/
│       └── Card.tsx                      [MODIFIED]
└── VISIBILITY_FIX.md                     [NEW]
```

## Result

Units are now clearly visible with:
- ✅ Strong borders and shadows
- ✅ Color contrast between elements
- ✅ Visual hierarchy
- ✅ Obvious interaction states
- ✅ Professional appearance

---

**Version**: 1.0.2
**Date**: November 25, 2025
**Status**: ✅ Visibility Issue Fixed

