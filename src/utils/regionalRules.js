export const REGIONAL_DATA = {
  ap_local: {
    id: 'ap_local',
    name: 'Andhra Pradesh (Standard)',
    fsi: 1.5,
    zoning: {
      minBuildableArea: 300,
      carFootprint: { l: 16, w: 8 },
      staircaseFootprint: { l: 10, w: 6 }
    },
    getSetbacks: (roadWidthFt, areaSqYards) => {
      // Heuristic setback logic based on typical municipal rules
      let front = 5;
      let rear = 3;
      let side = 3;

      if (areaSqYards > 300) {
        front = 10; rear = 6; side = 5;
      } else if (areaSqYards > 150) {
        front = 8; rear = 4; side = 4;
      }

      if (roadWidthFt >= 40) front = Math.max(front, 10);

      return { front, rear, side };
    }
  },
  ghmc: {
    id: 'ghmc',
    name: 'Hyderabad (GHMC)',
    fsi: 2.0, // Higher FSI usually allowed in city limits
    zoning: {
      minBuildableArea: 400,
      carFootprint: { l: 16, w: 8 },
      staircaseFootprint: { l: 10, w: 6 }
    },
    getSetbacks: (roadWidthFt, areaSqYards) => {
      let front = 6;
      let rear = 3;
      let side = 3.5;

      if (areaSqYards > 300) {
        front = 10; rear = 6; side = 5;
      } else if (areaSqYards > 150) {
        front = 8; rear = 4; side = 4;
      }

      if (roadWidthFt >= 40) front = Math.max(front, 10);

      return { front, rear, side };
    }
  }
};