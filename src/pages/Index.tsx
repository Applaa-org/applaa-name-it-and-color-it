import { useState } from 'react';
import { DrawingCanvas } from '@/components/DrawingCanvas';
import { ColorPalette } from '@/components/ColorPalette';
import { Toolbar } from '@/components/Toolbar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { sketches } from '@/data/sketches';
import { showError, showSuccess } from '@/utils/toast';
import { Wand2 } from 'lucide-react';

const Index = () => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState(sketches.unicorn);
  const [brushColor, setBrushColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(5);
  const [key, setKey] = useState(Date.now()); // Used to force re-render of canvas

  const handleGenerate = () => {
    const requestedSketch = prompt.toLowerCase().trim();
    if (sketches[requestedSketch]) {
      setImageUrl(sketches[requestedSketch]);
      setKey(Date.now()); // Reset canvas with new image
      showSuccess(`Here is a ${requestedSketch} for you to color!`);
    } else {
      showError(`Sorry, I don't have a sketch for "${prompt}". Try one of these: ${Object.keys(sketches).join(', ')}`);
    }
  };

  const handleClear = () => {
    setKey(Date.now()); // This will remount the DrawingCanvas component
  };

  return (
    <div className="container mx-auto p-4 sm:p-8">
      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Panel: Controls */}
        <Card className="w-full lg:w-1/3 lg:sticky lg:top-20">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Let's Get Creative!</CardTitle>
            <CardDescription>What would you like to draw today?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="prompt-input" className="font-semibold">Enter a prompt</label>
              <div className="flex gap-2">
                <Input
                  id="prompt-input"
                  placeholder="e.g., lion, mountains, castle"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleGenerate()}
                />
                <Button onClick={handleGenerate}><Wand2 className="mr-2 h-4 w-4" /> Generate</Button>
              </div>
               <p className="text-xs text-muted-foreground">Try: {Object.keys(sketches).join(', ')}</p>
            </div>
            
            <div className="space-y-3">
              <h3 className="font-semibold">Color Palette</h3>
              <ColorPalette selectedColor={brushColor} onColorChange={setBrushColor} />
            </div>

            <div className="space-y-3">
               <h3 className="font-semibold">Tools</h3>
              <Toolbar
                brushSize={brushSize}
                onBrushSizeChange={setBrushSize}
                onEraserClick={() => setBrushColor('#FFFFFF')}
                onClearClick={handleClear}
              />
            </div>
          </CardContent>
        </Card>

        {/* Right Panel: Canvas */}
        <div className="w-full lg:w-2/3 flex justify-center items-center">
          {imageUrl && (
            <DrawingCanvas
              key={key}
              imageUrl={imageUrl}
              brushColor={brushColor}
              brushSize={brushSize}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;