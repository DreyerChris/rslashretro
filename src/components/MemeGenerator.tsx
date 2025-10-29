import { useState, useRef, useEffect } from "react";
import { X, Download } from "lucide-react";
import { memeTemplates } from "../memeTemplates";

interface MemeGeneratorProps {
  onCancel: () => void;
  onSave: (title: string, imageUrl: string) => void;
}

export default function MemeGenerator({
  onCancel,
  onSave,
}: MemeGeneratorProps) {
  const [selectedTemplate, setSelectedTemplate] = useState(memeTemplates[0]);
  const [textBoxes, setTextBoxes] = useState<string[]>(
    Array(selectedTemplate.textBoxes).fill("")
  );
  const [title, setTitle] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);

  // Initial load
  useEffect(() => {
    drawMeme();
  }, []);

  useEffect(() => {
    setTextBoxes(Array(selectedTemplate.textBoxes).fill(""));
    setImageLoaded(false);
    drawMeme();
  }, [selectedTemplate]);

  useEffect(() => {
    if (imageLoaded) {
      drawMeme();
    }
  }, [textBoxes]);

  const drawMeme = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Get template-specific text configuration
      const textConfig = getTemplateTextConfig(
        selectedTemplate.id,
        canvas.width,
        canvas.height
      );

      // Draw text boxes
      textBoxes.forEach((text, index) => {
        if (text && textConfig[index]) {
          const config = textConfig[index];

          // Set text style
          const useBlackText = config.blackText || false;
          ctx.fillStyle = useBlackText ? "black" : "white";
          ctx.strokeStyle = useBlackText ? "white" : "black";
          ctx.lineWidth = config.strokeWidth || 3;
          ctx.font = `bold ${config.fontSize}px Impact, sans-serif`;
          ctx.textAlign = config.align;

          const lines = wrapText(ctx, text.toUpperCase(), config.maxWidth);

          lines.forEach((line, lineIndex) => {
            const x = config.x;
            const y = config.y + lineIndex * (config.fontSize * 1.1);
            if (useBlackText) {
              // For black text, draw with minimal/no stroke
              ctx.fillText(line, x, y);
            } else {
              // For white text, draw with black outline
              ctx.strokeText(line, x, y);
              ctx.fillText(line, x, y);
            }
          });
        }
      });

      setImageLoaded(true);
    };

    img.src = selectedTemplate.url;
  };

  const getTemplateTextConfig = (
    templateId: string,
    width: number,
    height: number
  ) => {
    const configs: Record<
      string,
      Array<{
        x: number;
        y: number;
        fontSize: number;
        align: CanvasTextAlign;
        maxWidth: number;
        strokeWidth?: number;
        blackText?: boolean;
      }>
    > = {
      drake: [
        // Top text (disapproving drake)
        {
          x: width * 0.75,
          y: height * 0.2,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.45,
          strokeWidth: 0,
          blackText: true,
        },
        // Bottom text (approving drake)
        {
          x: width * 0.75,
          y: height * 0.7,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.45,
          strokeWidth: 0,
          blackText: true,
        },
      ],
      distracted: [
        // Girlfriend (left)
        {
          x: width * 0.2,
          y: height * 0.95,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.28,
        },
        // Boyfriend (center)
        {
          x: width * 0.5,
          y: height * 0.95,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.28,
        },
        // Other girl (right)
        {
          x: width * 0.8,
          y: height * 0.95,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.28,
        },
      ],
      "two-buttons": [
        // Left button
        {
          x: width * 0.35,
          y: height * 0.35,
          fontSize: Math.floor(width / 18),
          align: "center",
          maxWidth: width * 0.25,
        },
        // Right button
        {
          x: width * 0.65,
          y: height * 0.35,
          fontSize: Math.floor(width / 18),
          align: "center",
          maxWidth: width * 0.25,
        },
        // Person text (bottom)
        {
          x: width * 0.5,
          y: height * 0.9,
          fontSize: Math.floor(width / 15),
          align: "center",
          maxWidth: width * 0.4,
        },
      ],
      "change-my-mind": [
        // Sign text - positioned directly on the white sign
        {
          x: width * 0.65,
          y: height * 0.65,
          fontSize: Math.floor(width / 20),
          align: "center",
          maxWidth: width * 0.4,
          strokeWidth: 0,
          blackText: true,
        },
      ],
      "exit-12": [
        // Straight road (right side of green sign)
        {
          x: width * 0.78,
          y: height * 0.6,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.35,
        },
        // Car (bottom left)
        {
          x: width * 0.18,
          y: height * 0.88,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.28,
        },
        // Exit (top center on the green sign)
        {
          x: width * 0.6,
          y: height * 0.3,
          fontSize: Math.floor(width / 12),
          align: "center",
          maxWidth: width * 0.22,
        },
      ],
      "expanding-brain": [
        // Small brain (left panel, top)
        {
          x: width * 0.25,
          y: height * 0.12,
          fontSize: Math.floor(width / 13),
          align: "center",
          maxWidth: width * 0.4,
          strokeWidth: 0,
          blackText: true,
        },
        // Medium brain (left panel, second)
        {
          x: width * 0.25,
          y: height * 0.37,
          fontSize: Math.floor(width / 13),
          align: "center",
          maxWidth: width * 0.4,
          strokeWidth: 0,
          blackText: true,
        },
        // Large brain (left panel, third)
        {
          x: width * 0.25,
          y: height * 0.62,
          fontSize: Math.floor(width / 13),
          align: "center",
          maxWidth: width * 0.4,
          strokeWidth: 0,
          blackText: true,
        },
        // Galaxy brain (left panel, bottom)
        {
          x: width * 0.25,
          y: height * 0.87,
          fontSize: Math.floor(width / 13),
          align: "center",
          maxWidth: width * 0.4,
          strokeWidth: 0,
          blackText: true,
        },
      ],
      "success-kid": [
        // Bottom text only
        {
          x: width / 2,
          y: height * 0.95,
          fontSize: Math.floor(width / 10),
          align: "center",
          maxWidth: width * 0.9,
        },
      ],
      "disaster-girl": [
        // Top text
        {
          x: width / 2,
          y: height * 0.1,
          fontSize: Math.floor(width / 10),
          align: "center",
          maxWidth: width * 0.9,
        },
        // Bottom text
        {
          x: width / 2,
          y: height * 0.95,
          fontSize: Math.floor(width / 10),
          align: "center",
          maxWidth: width * 0.9,
        },
      ],
    };

    return (
      configs[templateId] || [
        // Default fallback for any meme
        {
          x: width / 2,
          y: height * 0.1,
          fontSize: Math.floor(width / 10),
          align: "center" as CanvasTextAlign,
          maxWidth: width * 0.9,
        },
        {
          x: width / 2,
          y: height * 0.95,
          fontSize: Math.floor(width / 10),
          align: "center" as CanvasTextAlign,
          maxWidth: width * 0.9,
        },
      ]
    );
  };

  const wrapText = (
    ctx: CanvasRenderingContext2D,
    text: string,
    maxWidth: number
  ): string[] => {
    const words = text.split(" ");
    const lines: string[] = [];
    let currentLine = words[0];

    for (let i = 1; i < words.length; i++) {
      const word = words[i];
      const width = ctx.measureText(currentLine + " " + word).width;
      if (width < maxWidth) {
        currentLine += " " + word;
      } else {
        lines.push(currentLine);
        currentLine = word;
      }
    }
    lines.push(currentLine);
    return lines;
  };

  const getTextLabel = (templateId: string, index: number): string => {
    const labels: Record<string, string[]> = {
      drake: ["No (Top Panel)", "Yes (Bottom Panel)"],
      distracted: ["Girlfriend", "Boyfriend", "Other Girl"],
      "two-buttons": ["Left Button", "Right Button", "Person Label"],
      "change-my-mind": ["Sign Text"],
      "exit-12": ["Straight Road", "Car/Driver", "Exit Sign"],
      "expanding-brain": [
        "Small Brain",
        "Medium Brain",
        "Large Brain",
        "Galaxy Brain",
      ],
      "success-kid": ["Bottom Text"],
      "disaster-girl": ["Top Text", "Bottom Text"],
    };

    return labels[templateId]?.[index] || `Text ${index + 1}`;
  };

  const compressImage = (canvas: HTMLCanvasElement): string => {
    const MAX_SIZE = 800; // Max width/height in pixels
    let tempCanvas = canvas;

    // If image is larger than MAX_SIZE, resize it
    if (canvas.width > MAX_SIZE || canvas.height > MAX_SIZE) {
      const scale = Math.min(MAX_SIZE / canvas.width, MAX_SIZE / canvas.height);
      const newWidth = Math.floor(canvas.width * scale);
      const newHeight = Math.floor(canvas.height * scale);

      tempCanvas = document.createElement("canvas");
      tempCanvas.width = newWidth;
      tempCanvas.height = newHeight;
      const ctx = tempCanvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(canvas, 0, 0, newWidth, newHeight);
      }
    }

    // Convert to JPEG with quality 0.7 for good compression
    // This keeps file size under Convex's 1MB limit
    return tempCanvas.toDataURL("image/jpeg", 0.7);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    if (!canvas || !title.trim()) return;

    const imageUrl = compressImage(canvas);
    onSave(title, imageUrl);
  };

  return (
    <div className="bg-[#1a1a1b] rounded-2xl shadow-2xl p-6 border border-[#343536]">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-[#d7dadc]">Create Your Meme</h2>
        <button
          onClick={onCancel}
          className="text-[#818384] hover:text-[#d7dadc] transition-colors hover:bg-[#272729] p-2 rounded-lg"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Left Column - Controls */}
        <div className="space-y-4">
          {/* Template Selection */}
          <div>
            <label className="block text-sm font-semibold text-[#d7dadc] mb-2">
              Select Template
            </label>
            <select
              value={selectedTemplate.id}
              onChange={(e) => {
                const template = memeTemplates.find(
                  (t) => t.id === e.target.value
                );
                if (template) setSelectedTemplate(template);
              }}
              className="w-full px-3 py-2 bg-[#272729] border border-[#343536] text-[#d7dadc] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4500]"
            >
              {memeTemplates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </div>

          {/* Text Inputs */}
          {textBoxes.map((text, index) => {
            const label = getTextLabel(selectedTemplate.id, index);
            return (
              <div key={index}>
                <label className="block text-sm font-semibold text-[#d7dadc] mb-2">
                  {label}
                </label>
                <input
                  type="text"
                  value={text}
                  onChange={(e) => {
                    const newTexts = [...textBoxes];
                    newTexts[index] = e.target.value;
                    setTextBoxes(newTexts);
                  }}
                  placeholder={`Enter ${label.toLowerCase()}...`}
                  className="w-full px-3 py-2 bg-[#272729] border border-[#343536] text-[#d7dadc] placeholder-[#818384] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4500]"
                />
              </div>
            );
          })}

          {/* Post Details */}
          <div className="pt-4 border-t border-[#343536]">
            <label className="block text-sm font-semibold text-[#d7dadc] mb-2">
              Post Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your meme a title..."
              className="w-full px-3 py-2 bg-[#272729] border border-[#343536] text-[#d7dadc] placeholder-[#818384] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4500]"
            />
          </div>
        </div>

        {/* Right Column - Preview */}
        <div>
          <label className="block text-sm font-semibold text-[#d7dadc] mb-2">
            Preview
          </label>
          <div className="border-2 border-[#343536] rounded-xl overflow-hidden bg-[#272729]">
            <canvas ref={canvasRef} className="max-w-full h-auto" />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-[#343536]">
        <button
          onClick={onCancel}
          className="px-5 py-2 text-[#d7dadc] hover:bg-[#272729] rounded-lg transition-colors font-semibold"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={!title.trim()}
          className="flex items-center space-x-2 bg-[#ff4500] hover:bg-[#ff5722] text-white px-6 py-2 rounded-lg font-bold transition-all duration-200 disabled:bg-[#4a4a4b] disabled:cursor-not-allowed shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
        >
          <Download className="w-5 h-5" />
          <span>Post to r/Retro</span>
        </button>
      </div>
    </div>
  );
}
