"use client";

import { PFP_SHAPES, PfpShape, getPfpShapeStyle } from "@/lib/pfpShapes";

export default function PfpShapePicker({
  value,
  onChange,
}: {
  value: PfpShape;
  onChange: (shape: PfpShape) => void;
}) {
  return (
    <div className="flex gap-3">
      {PFP_SHAPES.map((shape) => (
        <button
          key={shape}
          onClick={() => onChange(shape)}
          className={`w-12 h-12 bg-neutral-700 border-2 ${
            value === shape ? "border-[#39ff14]" : "border-transparent"
          }`}
          style={getPfpShapeStyle(shape)}
          title={shape}
        />
      ))}
    </div>
  );
}
