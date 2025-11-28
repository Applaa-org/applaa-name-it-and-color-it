import React from 'react';
import { Eraser, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';

interface ToolbarProps {
  brushSize: number;
  onBrushSizeChange: (size: number) => void;
  onEraserClick: () => void;
  onClearClick: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  brushSize,
  onBrushSizeChange,
  onEraserClick,
  onClearClick,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 rounded-lg bg-card p-4 shadow-md border">
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <Label htmlFor="brush-size" className="font-semibold">Brush Size</Label>
        <Slider
          id="brush-size"
          min={1}
          max={50}
          step={1}
          value={[brushSize]}
          onValueChange={(value) => onBrushSizeChange(value[0])}
          className="w-32"
        />
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" onClick={onEraserClick} aria-label="Eraser">
          <Eraser className="h-4 w-4" />
        </Button>
        <Button variant="destructive" size="icon" onClick={onClearClick} aria-label="Clear Canvas">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};