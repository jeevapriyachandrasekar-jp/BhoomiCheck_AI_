import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { Map as MapIcon, Layers, Info } from 'lucide-react';

interface HeatmapProps {
  village: string;
}

export function Heatmap({ village }: HeatmapProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 800;
    const height = 400;
    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    // Create a simulated grid for the village
    const cols = 20;
    const rows = 10;
    const cellWidth = width / cols;
    const cellHeight = height / rows;

    const data = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        data.push({
          x: c * cellWidth,
          y: r * cellHeight,
          risk: Math.random() * 100,
          id: `S${Math.floor(Math.random() * 900) + 100}`
        });
      }
    }

    const colorScale = d3.scaleSequential(d3.interpolateYlOrRd).domain([0, 100]);

    const g = svg.append('g');

    g.selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', d => d.x)
      .attr('y', d => d.y)
      .attr('width', cellWidth - 2)
      .attr('height', cellHeight - 2)
      .attr('rx', 4)
      .attr('fill', d => colorScale(d.risk))
      .attr('opacity', 0.8)
      .on('mouseover', function(event, d) {
        d3.select(this).attr('opacity', 1).attr('stroke', '#fff').attr('stroke-width', 2);
      })
      .on('mouseout', function() {
        d3.select(this).attr('opacity', 0.8).attr('stroke', 'none');
      });

    // Add some "hotspots"
    const hotspots = [
      { x: width * 0.2, y: height * 0.3, r: 40 },
      { x: width * 0.7, y: height * 0.6, r: 60 },
    ];

    g.selectAll('circle')
      .data(hotspots)
      .enter()
      .append('circle')
      .attr('cx', d => d.x)
      .attr('cy', d => d.y)
      .attr('r', d => d.r)
      .attr('fill', 'none')
      .attr('stroke', '#ef4444')
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4,4')
      .attr('opacity', 0.5);

  }, [village]);

  return (
    <div className="p-8 bg-white/5 border border-white/10 rounded-3xl backdrop-blur-xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-red-500/10 rounded-xl text-red-500">
            <MapIcon className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-white">Geospatial Risk Heatmap</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">Low Risk</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-white/40 text-[10px] font-bold uppercase tracking-widest">High Risk</span>
          </div>
        </div>
      </div>

      <div className="relative aspect-[2/1] bg-black/40 rounded-2xl overflow-hidden border border-white/5">
        <svg 
          ref={svgRef} 
          viewBox="0 0 800 400" 
          className="w-full h-full"
          preserveAspectRatio="xMidYMid meet"
        />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <button className="p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white/60 transition-all">
            <Layers className="w-4 h-4" />
          </button>
        </div>

        <div className="absolute bottom-4 right-4 p-4 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl max-w-[200px] space-y-2">
          <div className="flex items-center gap-2 text-white/80 text-[10px] font-bold uppercase">
            <Info className="w-3 h-3" />
            Spatial Clustering
          </div>
          <p className="text-white/40 text-[10px] leading-tight">
            Identified 2 emerging litigation hotspots in {village} based on historical dispute density.
          </p>
        </div>
      </div>
    </div>
  );
}
