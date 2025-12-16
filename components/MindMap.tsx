
import React, { useEffect, useRef } from 'react';
import {
  select,
  zoom,
  zoomIdentity,
  forceSimulation,
  forceLink,
  forceManyBody,
  forceCenter,
  forceCollide,
  drag,
  schemeTableau10
} from 'd3';
import { MindMapData, MindMapNode, MindMapLink } from '../types';
import { Maximize } from 'lucide-react';

interface Props {
  data: MindMapData;
  width?: number;
  height?: number;
  isDarkMode: boolean;
}

export const MindMap: React.FC<Props> = ({ data, width = 600, height = 400, isDarkMode }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomBehaviorRef = useRef<any>(null);

  useEffect(() => {
    if (!data || !svgRef.current) return;

    const svg = select(svgRef.current);
    svg.selectAll("*").remove(); // Clear previous

    // Create a container group for zooming and panning
    const container = svg.append("g");

    // Initialize Zoom behavior
    const zoomBehavior = zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.1, 4]) // Zoom limit: 0.1x to 4x
      .on("zoom", (event) => {
        container.attr("transform", event.transform);
      });

    zoomBehaviorRef.current = zoomBehavior;

    // Apply zoom to SVG
    svg.call(zoomBehavior)
       .on("dblclick.zoom", null); // Disable double click to zoom

    // Clone data to avoid mutating props and allow d3 to attach properties
    const nodes: MindMapNode[] = data.nodes.map(d => ({ ...d }));
    const links: MindMapLink[] = data.links.map(d => ({ ...d }));

    // Force Simulation
    const simulation = forceSimulation<MindMapNode>(nodes)
      .force("link", forceLink<MindMapNode, MindMapLink>(links).id((d) => d.id).distance(120))
      .force("charge", forceManyBody<MindMapNode>().strength(-500))
      .force("center", forceCenter<MindMapNode>(width / 2, height / 2))
      .force("collide", forceCollide<MindMapNode>(55));

    // --- Dynamic Color Configuration ---
    
    // Background color matches the Tailwind classes bg-slate-50 (#f8fafc) and bg-slate-950 (#020617)
    // We use this for the node "cutout" border.
    const bgColor = isDarkMode ? "#020617" : "#f8fafc";
    
    // Links: Light Slate for dark mode, Dark Slate for light mode
    const linkStroke = isDarkMode ? "#94a3b8" : "#64748b"; // slate-400 vs slate-500
    
    // Link Labels: Text color and Halo color (halo matches background to create separation)
    const linkLabelColor = isDarkMode ? "#cbd5e1" : "#475569"; // slate-300 vs slate-600
    const linkLabelHalo = bgColor;

    // Shadows: Stronger opacity in dark mode
    const shadowColor = isDarkMode ? "rgba(0,0,0,0.6)" : "rgba(0,0,0,0.15)";
    
    // --- Rendering ---

    // 1. Draw Links
    const link = container.append("g")
      .attr("stroke", linkStroke)
      .attr("stroke-opacity", 0.6)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke-width", 2);

    // 2. Draw Link Labels (with Halo for readability)
    const linkLabelGroup = container.append("g")
        .attr("class", "link-labels")
        .attr("pointer-events", "none"); // Let clicks pass through to canvas/pan

    const linkText = linkLabelGroup
      .selectAll("text")
      .data(links)
      .join("text")
      .text(d => d.label || "")
      .attr("font-size", "11px")
      .attr("font-family", "Atkinson Hyperlegible")
      .attr("fill", linkLabelColor)
      .attr("text-anchor", "middle")
      .attr("dy", -4);
      
    // Apply Halo to link text
    linkText.each(function() {
        const textNode = select(this);
        textNode.clone(true)
            .lower() // Put behind the main text
            .attr("stroke", linkLabelHalo)
            .attr("stroke-width", 4)
            .attr("stroke-linejoin", "round")
            .attr("stroke-linecap", "round")
            .attr("fill", "none");
    });

    // 3. Draw Nodes
    const node = container.append("g")
      .selectAll("g")
      .data(nodes)
      .join("g")
      .attr("cursor", "grab")
      .call(drag<SVGGElement, MindMapNode>()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended) as any);

    // Node circles
    node.append("circle")
      .attr("r", 40)
      .attr("fill", d => schemeTableau10[d.group % 10] || "#6366f1")
      .attr("stroke", bgColor) // Matches background for cutout effect
      .attr("stroke-width", 3)
      .attr("class", "node-circle")
      .style("filter", `drop-shadow(0px 4px 4px ${shadowColor})`)
      .style("transition", "all 0.3s ease");

    // Node labels
    node.append("text")
      .text(d => d.label)
      .attr("text-anchor", "middle")
      .attr("dy", ".35em") // Vertically center
      .style("font-size", "12px")
      .style("font-family", "Atkinson Hyperlegible")
      .style("font-weight", "bold")
      .style("fill", "#ffffff") // Always white text on colored nodes for contrast
      .style("pointer-events", "none")
      .style("text-shadow", "0px 1px 3px rgba(0,0,0,0.8)"); // Strong shadow for readability

    // --- Interactions ---

    node
      .on("mouseover", function() {
        // Hover State
        select(this).select("circle")
          .transition().duration(250)
          .attr("r", 48)
          .style("filter", "drop-shadow(0px 0px 15px rgba(99, 102, 241, 0.6))")
          // High contrast stroke on hover
          .attr("stroke", isDarkMode ? "#ffffff" : "#4f46e5") 
          .attr("stroke-width", 4);
        
        select(this).select("text")
           .transition().duration(250)
           .style("font-size", "14px");
           
        // Bring to front
        select(this).raise();
      })
      .on("mouseout", function() {
        // Reset State
        select(this).select("circle")
          .transition().duration(250)
          .attr("r", 40)
          .style("filter", `drop-shadow(0px 4px 4px ${shadowColor})`)
          // Reset to background color for cutout effect
          .attr("stroke", bgColor) 
          .attr("stroke-width", 3);

        select(this).select("text")
           .transition().duration(250)
           .style("font-size", "12px");
      });

    // --- Simulation Tick ---

    simulation.on("tick", () => {
      // Update Links
      link
        .attr("x1", (d: any) => d.source.x)
        .attr("y1", (d: any) => d.source.y)
        .attr("x2", (d: any) => d.target.x)
        .attr("y2", (d: any) => d.target.y);

      // Update Link Labels (Text & Halo)
      // Select both the text and its clone (which shares the data)
      linkLabelGroup.selectAll("text")
        .attr("x", (d: any) => (d.source.x + d.target.x) / 2)
        .attr("y", (d: any) => (d.source.y + d.target.y) / 2);

      // Update Nodes
      node.attr("transform", (d) => `translate(${d.x},${d.y})`);
    });

    // --- Drag Handlers ---

    function dragstarted(event: any, d: MindMapNode) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      d.fx = d.x;
      d.fy = d.y;
      select(this).attr("cursor", "grabbing");
    }

    function dragged(event: any, d: MindMapNode) {
      d.fx = event.x;
      d.fy = event.y;
    }

    function dragended(event: any, d: MindMapNode) {
      if (!event.active) simulation.alphaTarget(0);
      d.fx = null;
      d.fy = null;
      select(this).attr("cursor", "grab");
    }

    return () => {
        simulation.stop();
    };

  }, [data, width, height, isDarkMode]);

  const handleZoomReset = () => {
      if (!svgRef.current || !zoomBehaviorRef.current) return;
      select(svgRef.current)
        .transition()
        .duration(750)
        .call(zoomBehaviorRef.current.transform, zoomIdentity);
  }

  return (
    <div className="relative border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-950 group transition-colors duration-300">
      <svg 
        ref={svgRef} 
        width={width} 
        height={height} 
        viewBox={`0 0 ${width} ${height}`} 
        className="w-full h-auto touch-none cursor-move" 
      />
      
      {/* Controls Overlay */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button 
            onClick={handleZoomReset}
            className="bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-200 transition-colors"
            title="Reset View"
        >
            <Maximize size={18} />
        </button>
      </div>

      <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-slate-500 dark:text-slate-400 shadow-sm border border-slate-200 dark:border-slate-700 pointer-events-none select-none transition-colors">
        Scroll to Zoom • Drag to Pan
      </div>
    </div>
  );
};
