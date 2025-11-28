import React from 'react';
import { cn } from '@/lib/utils';

interface ColorPaletteProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
}

const colors = [
  '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
  '#FFA500', '#800080', '#FFFFFF', '#808080', '#A52A2A'
];

export const ColorPalette: React.FC<ColorPaletteProps> = ({ selectedColor, onColorChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map((color) => (
        <button
          key={color}
          onClick={() => onColorChange(color)}
          className={cn(
            'w-8 h-8 rounded-full border-2 transition-transform transform hover:scale-110',
            selectedColor === color ? 'border-blue-500 scale-110' : 'border-transparent'
          )}
          style={{ backgroundColor: color }}
          aria-label={`Select color ${color}`}
        />
      ))}
    </div>
  );
};