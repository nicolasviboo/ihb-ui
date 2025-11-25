// Mock building topology - represents existing building information
// In production, this would come from the backend API

import { BuildingTopology, Room } from '@/types/heat-billing';

export const mockBuildingTopology: BuildingTopology = {
  id: 'building-1',
  name: 'Altes Dorfschulhaus',
  levels: [
    {
      id: 'level-1',
      name: 'Ground Floor',
      floor: 0,
      zones: [
        {
          id: 'zone-1-1',
          name: 'Entrance',
          rooms: [
            { id: 'room-1-1', name: 'Lobby', area: 25, floor: 0, meters: [] },
            { id: 'room-1-2', name: 'Stairwell', area: 12, floor: 0, meters: [] },
          ],
        },
      ],
    },
    {
      id: 'level-2',
      name: 'First Floor',
      floor: 1,
      zones: [
        {
          id: 'zone-2-1',
          name: 'Apartment 1.1',
          rooms: [
            { id: 'room-2-1', name: 'Living Room 1.1', area: 28, floor: 1, meters: [] },
            { id: 'room-2-2', name: 'Bedroom 1.1', area: 18, floor: 1, meters: [] },
            { id: 'room-2-3', name: 'Kitchen 1.1', area: 15, floor: 1, meters: [] },
            { id: 'room-2-4', name: 'Bathroom 1.1', area: 8, floor: 1, meters: [] },
          ],
        },
        {
          id: 'zone-2-2',
          name: 'Apartment 1.2',
          rooms: [
            { id: 'room-2-5', name: 'Living Room 1.2', area: 32, floor: 1, meters: [] },
            { id: 'room-2-6', name: 'Bedroom 1.2', area: 20, floor: 1, meters: [] },
            { id: 'room-2-7', name: 'Kitchen 1.2', area: 16, floor: 1, meters: [] },
            { id: 'room-2-8', name: 'Bathroom 1.2', area: 9, floor: 1, meters: [] },
          ],
        },
      ],
    },
    {
      id: 'level-3',
      name: 'Second Floor',
      floor: 2,
      zones: [
        {
          id: 'zone-3-1',
          name: 'Apartment 2.1',
          rooms: [
            { id: 'room-3-1', name: 'Living Room 2.1', area: 26, floor: 2, meters: [] },
            { id: 'room-3-2', name: 'Bedroom 2.1', area: 17, floor: 2, meters: [] },
            { id: 'room-3-3', name: 'Kitchen 2.1', area: 14, floor: 2, meters: [] },
            { id: 'room-3-4', name: 'Bathroom 2.1', area: 7, floor: 2, meters: [] },
          ],
        },
        {
          id: 'zone-3-2',
          name: 'Apartment 2.2',
          rooms: [
            { id: 'room-3-5', name: 'Living Room 2.2', area: 30, floor: 2, meters: [] },
            { id: 'room-3-6', name: 'Bedroom 1 2.2', area: 18, floor: 2, meters: [] },
            { id: 'room-3-7', name: 'Bedroom 2 2.2', area: 16, floor: 2, meters: [] },
            { id: 'room-3-8', name: 'Kitchen 2.2', area: 15, floor: 2, meters: [] },
            { id: 'room-3-9', name: 'Bathroom 2.2', area: 10, floor: 2, meters: [] },
          ],
        },
      ],
    },
    {
      id: 'level-4',
      name: 'Third Floor',
      floor: 3,
      zones: [
        {
          id: 'zone-4-1',
          name: 'Apartment 3.1',
          rooms: [
            { id: 'room-4-1', name: 'Living Room 3.1', area: 27, floor: 3, meters: [] },
            { id: 'room-4-2', name: 'Bedroom 3.1', area: 19, floor: 3, meters: [] },
            { id: 'room-4-3', name: 'Kitchen 3.1', area: 15, floor: 3, meters: [] },
            { id: 'room-4-4', name: 'Bathroom 3.1', area: 8, floor: 3, meters: [] },
          ],
        },
      ],
    },
  ],
};

// Flatten all rooms for easy access
export const getAllRooms = (topology: BuildingTopology): Room[] => {
  const rooms: Room[] = [];
  topology.levels.forEach((level) => {
    level.zones.forEach((zone) => {
      rooms.push(...zone.rooms);
    });
  });
  return rooms;
};

// Get rooms by floor
export const getRoomsByFloor = (topology: BuildingTopology, floor: number): Room[] => {
  return getAllRooms(topology).filter((room) => room.floor === floor);
};

// Get unassigned rooms
export const getUnassignedRooms = (topology: BuildingTopology): Room[] => {
  return getAllRooms(topology).filter((room) => !room.assignedToUnit);
};

