
import { useEffect, useRef } from "react";

function AudioVisualizer({ waveform }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !waveform.length) return;

    const ctx = canvas.getContext("2d");

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Waveform dimensions
    const gap = 0.5;
    const totalBars = waveform.length;

    // Calculate bar width INCLUDING spacing
    const totalGap = (totalBars - 1) * gap;
    const barWidth = (width - totalGap) / totalBars;

    const centerY = height / 2;

    waveform.forEach((value, index) => {
      const barHeight = value * ((height / 1.5));

      // Position each bar using its width + gap
      const x = index * (barWidth + gap);
      const y = centerY - barHeight / 2;

      ctx.fillStyle = "#b6f36b";
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, barHeight, barWidth / 2);
      ctx.fill();
    });

  }, [waveform]);

  return (
    <canvas
      ref={canvasRef}
      className="h-[170px] w-full rounded-xl border border-white/[0.06] bg-[#0b0e14]"
    />
  );
}

export default AudioVisualizer;
