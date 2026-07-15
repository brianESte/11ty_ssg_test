---
permalink: false
title: Blank Maze
id: blank-maze
tags: module
blurb: Insert witty blurb about a maze with invisible walls.
instructions: The objective is to guide the player dot (blue) to the goal dot (green). One of the mazes shown below has been selected by the device. Match the red maze markers on the module to one of the options below. Note that the maze may be rotated from what is shown in the manual.
---
<div class="grid">
	<!-- All mazes were generated using https://mazegenerator.net/ -->
	<svg class="row1 col1" viewBox="-4 -4 8 8">
		<defs>
			<pattern id="maze_dots" height="0.125" width="0.125">
				<circle cx=".5" cy=".5" r=".1" fill="#999999"/>
			</pattern>
			<rect id="maze_outline" width="8" height="8" stroke="black" stroke-width="0.2" fill="url(#maze_dots)"/>
			<circle id="maze_marker" r="0.35" fill="none" stroke="#000" stroke-width="0.05"/>
		</defs>
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M -3,-3 v1 h1 v-2 M -1,-4 v1 h2 v2 h-1 v2 h-3 v2 h1 M 2,-4 v5 M 3,-3 v1 h-1 M 1,1 v-1 h1 M 0 -2 h-1 v2 M -4,-1 h3 M-2,0 v1 M3,-1 v5 M -2,2 h5 M 2,3 h-3 v1 M-4,0 h1" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-2.5" y="-0.5"/>
		<use href="#maze_marker" x="3.5" y="-1.5"/>
	</svg>
	<svg class="row1 col2" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-1,-4 v2 h1 v1 M-3,-3 h2 M0,-4 v1 h1 v4 h2 v-1 M-3,0 v-2 h1 v1 h1 v1 h2 M1,-1 h1 v1 M2,1 v2 h-1 M2,-4 v1 M3,-3 v2 h1 M2,-2 h1 M-4,1 h2 M-2,0 v2 h-1 v1 M-1,3 v-2 h1 v1 h1 M-2,4 v-1 h2 M3,2 v2" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-2.5" y="-0.5"/>
		<use href="#maze_marker" x="2.5" y="-0.5"/>
		<g style="display: none">
			<text x="-3.5" y="-3.2" font-size="0.8px" font-family="sans-serif">C9  18  C5  C9</text>
		</g>
	</svg>
	<svg class="row1 col3" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-4,-3 h2 M-1,-4 v1 h1 v1 M1,-4 v1 h2 M-3,-1 v-1 h1 v2 M-3,0 h3 M0,-1 v2 h4 M-1,-1 v-1 h4 v2 h-2 M1,-2 v1 h1 M-4,1 h3 M-3,2 h4 v-1 M0,2 v1 M-4,3 h1 M-2,3 v1 M-1,3 v1 M1,3 v1 M3,2 h-1 v2 M3,3 h1" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-2.5" y="-0.5"/>
		<use href="#maze_marker" x="-0.5" y="1.5"/>
	</svg>
	<svg class="row2 col1" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-3,-3 h1 v4 M-4,-2 h3 M1,-4 v1 h2 v1 M-1,-4 v1 h1 v2 h-1 M0,-2 h2 v2 M1,-1 v1 M3,-1 h1 M3,0 h-3 v2 h2 M-3,-1 v4 h1 M-1,0 v4 M-3,2 h2 M0,3 v1 M1,1 h3 M3,1 v2 h-2" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-2.5" y="-0.5"/>
		<use href="#maze_marker" x="-0.5" y="2.5"/>
	</svg>
	<svg class="row2 col2" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-3,-4 v1 M-3,-2 v1 h-1 M-1,-4 v1 h-1 v3 M0,-4 v2 h-1 v1 M3,-4 v1 M2,-2 v-1 h-1 v2 h2 v-1 h1 M-3,0 h4 M0,-1 v1 M-1,0 v2 M2,-1 v2 h-2 v2 h-3 M-3,1 h1 v2 M-4,2 h1 M0,2 h3 M2,2 v1 M3,3 h1 M1,3 v1 M2,0 h1 M3,1 h1" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-2.5" y="-2.5"/>
		<use href="#maze_marker" x="-0.5" y="2.5"/>
	</svg>
	<svg class="row2 col3" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-3,-3 h3 M-1,-4 v1 M1,-4 v3 h2 M2,-3 h2 M2,-2 h1 v2 M-3,-1 v-1 h4 M-1,-2 v3 h-2 M-2,-1 v1 h-2 M0,-1 v2 h4 M0,0 h1 M2,0 v1 M-3,3 v-1 h3 v2 M-1,3 h-1 v1 M1,1 v2 M1,2 h2 M3,3 h-1 v1" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-2.5" y="-2.5"/>
		<use href="#maze_marker" x="-3.5" y="1.5"/>
	</svg>
	<svg class="row3 col1" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-2,-4 v1 h-1 v4 h2 v2 h-2 M-3,-1 h1 M0,-4 v1 M-2,-2 h1 M3,-3 h-4 v3 M0,-2 h4 M-2,0 h2 M-2,1 v1 M-4,2 h1 M1,1 v-1 h2 v-1 h-3 v4 M0,2 h3 M1,2 v1 M2,1 v1 M3,1 v2 M2,3 v1" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-2.5" y="-2.5"/>
		<use href="#maze_marker" x="-0.5" y="3.5"/>
	</svg>
	<svg class="row3 col2" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-2,-3 h-1 v3 h1 v1 h1 M-3,-2 h1 M-1,-4 v2 h1 v1 M-2,-1 h4 v1 h-3 v2 h1 v1 h-1 M0,-4 v1 h1 v1 h2 v-1 M2,-4 v1 M4,-1 h-1 v3 M-4,1 h1 v1 h1 v1 M-3,3 v1 M0,1 h3 M1,1 v2 h2 M2,2 v1" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-1.5" y="-1.5"/>
		<use href="#maze_marker" x="0.5" y="3.5"/>
	</svg>
	<svg class="row3 col3" viewBox="-4 -4 8 8">
		<use href="#maze_outline" x="-4" y="-4" />
		<path d="M-2,-4 v1 h-1 v1 M0,-4 v1 h-1 v1 h-1 v1 h-1 v1 h2 M-2,0 v1 h2 v-1 M1,-4 v3 h-2 M2,-3 h1 v1 h-3 M2,-1 v2 h-1 M4,-1 h-1 v3 h-1 v1 h-1 M1,0 v2 h-5 M-3,1 v1 M0,2 v1 M-3,3 h2 v1 M3,3 v1" fill="none" stroke="#000" stroke-width="0.1"/>
		<use href="#maze_marker" x="-0.5" y="-0.5"/>
		<use href="#maze_marker" x="0.5" y="3.5"/>
	</svg>
</div>
