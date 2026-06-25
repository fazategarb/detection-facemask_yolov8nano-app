// import { BoundingBox } from '../types/detection';

export const getColorByClass = (className: string): string => {
  switch (className) {
    case 'with_mask':
      return '#10B981'; // Hijau
    case 'incorrect_mask':
      return '#F59E0B'; // Amber/Jingga
    case 'without_mask':
    default:
      return '#EF4444'; // Merah
  }
};