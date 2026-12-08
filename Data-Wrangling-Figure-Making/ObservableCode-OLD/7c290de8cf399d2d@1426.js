function _1(md){return(
md`# Expanded Aesthetic Criteria for Layered Graphs using ILP Optimization

This notebook contains the visualizations for the results on an experiment focused on modeling and benchmarking optimization models for several aesthetic criteria for layouts of layered graphs. 

## Data

Below is the processed experiment data. `
)}

function _quantiles(__query,FileAttachment,invalidation){return(
__query(FileAttachment("quantiles@2.csv"),{from:{table:"quantiles"},sort:[],slice:{to:null,from:null},filter:[],select:{columns:null}},invalidation)
)}

function _fullNames(){return(
[
  "Edge Crossings",
  "Edge Length",
  "Crossing Angle",
  "Crossing Fairness",
  "Length Fairness",
  "Node Symmetry",
  "Edge Symmetry",
  "Edge Bundling",
  "Min-Max Edge Crossings",
  "Planarization (old)",
  "Cr + EL",
  "Cr + Crossing Angle",
  "Cr + Crossing Fairness",
  "Cr + Length Fairness",
  "Cr + Node Symmetry",
  "Cr + Edge Symmetry",
  "Cr + Edge Bundling",
  "Cr + Min-Max Edge Crossings",
  "Cr + Planarization (old)",
  "Edge Length (fixed x)",
  "Crossing Angle (fixed x)",
  "Length Fairness (fixed x)",
  "Node Symmetry (fixed x)",
  "Edge Symmetry (fixed x)",
  "Crossing Angle + EL (fixed x)",
  "Length Fairness + EL (fixed x)",
  "Node Symmetry + EL (fixed x)",
  "Edge Symmetry + EL(fixed x)",
  "Planarization ",
  "Cr + Planarization"
]
)}

function _categories(){return(
[
  "Cr",
  "EL",
  "Angle",
  "CrFair",
  "ELFair",
  "NSym",
  "ESym",
  "Bundle",
  "MinMax",
  "Planar",
  "Cr+EL",
  "Cr+Angle",
  "Cr+CrFair",
  "Cr+ELFair",
  "Cr+NSym",
  "Cr+ESym",
  "Cr+Bundle",
  "Cr+MinMax",
  "Cr+Planar",
  "EL",
  "Angle",
  "ELFair",
  "NSym",
  "ESym",
  "Angle+EL",
  "ELFair+EL",
  "NSym+EL",
  "ESym+EL",
  "Planar",
  "Cr+Planar"
]
)}

function _colors(){return(
[
  "#D00000", // CR, Red
  "#457B9D", // Bend, Blue
  "#F4A300", // Angle, Yellow
 "#F4A300", // CRFair, yellow
  "#457B9D", // BendFair, Blue
  "#F4A300", // SymN, Yellow
  "#F4A300", // SymNE, Yellow
  "#F4A300", // Bundle, Yellow
  "#F4A300", // MinMax, Yellow
  "#FF006E", // MinEwCr, Pink
  "#8E44AD", // CR+Bend, Red
  "#D00000", // CR+Angle, Red
  "#D00000", // CR+CRFair, Red
  "#D00000", // CR+BendFair, Red
  "#D00000", // CR+SymN, Red
  "#D00000", // CR+SymNE, Red
  "#D00000", // CR+Bundle, Red
  "#D00000", // CR+MinMax, Red
  "#D00000", // CR+MinEwCr, Soft Lilac
  "#457B9D", // Bend (fixed x), Blue
  "#8E44AD", // Angle (fixed x), Blue
  "#8E44AD", // BendFair (fixed x), Blue
  "#8E44AD", // SymN (fixed x), Red
  "#8E44AD", // SymNE (fixed x), Gold
  "#457B9D", // Angle+Bend (fixed x), Blue
  "#457B9D", // BendFair+Bend (fixed x), Rose
  "#457B9D", // SymN+Bend (fixed x), Dark Purple
  "#457B9D", // SymNE+Bend (fixed x), Electric Purple
  "#F4A300", // MaxPlanar, Cerulean
  "#D00000"  // CR+MaxPlanar, Red
]
)}

function _data(FileAttachment){return(
FileAttachment("quantiles@2.csv").csv()
)}

function _7(md){return(
md`## Results per Aesthetic Criteria
This section highlights the results for the models that optimize for each of the aesthetic criteria. 

**Note:** Throughout the design and experiment process, we did not know how we would group the graphs for final figures (namely in respect to which lines would be in the same chart and what x-axis cut-offs would be used).`
)}

function _qData(d3,data){return(
Object.fromEntries(d3.group(data, d => d.combo_idx))
)}

function _9(drawAreaPlot,qData){return(
drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [29, 28].includes(Number(key)))), 600, 500, 250).attr("transform", "translate(10, 20)").node()
)}

function _drawAreaPlot(d3,colors,categories,fullNames){return(
function drawAreaPlot(data, width, height, xmax){

  // properties
  const margin = { top: 50, right: 50, bottom: 50, left: 50 };

  //specify later

  // props
  const lineWidth = 5;
  const barWidth = 5;
  const axisColor = "#404040"
  
  // scale - confirm with XXX if need to resize per chart
  //const xmax = d3.max(d3.max(Object.values(data)), (d) => Number(d.Nodes))

  let x = d3.scaleLinear()
    .domain([0, xmax])
    .range([margin.left, width - margin.right]);

  // y val
  //const ymax = d3.max(Object.entries(data), d => d3.max(d[1],i=> i.Runtime_upper));
  
  const ymax = d3.max(Object.values(data), d => d3.max(d, (i) => i.Runtime_upper));
  ///const ymin = d3.min(Object.values(data), d => d3.min(d, (i) => i.Runtime_lower));
  const ymin = 0.0017;
  
  let y = d3.scaleLog()
    .domain([ymin,600])
    .range([height - margin.bottom, margin.top])
  
  
  const xAxis = g => g
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .style("font-size", "16px")
    .call(d3.axisBottom(x).ticks(5))  
    .call(g => g.select(".domain")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change axis line weight
    .call(g => g.selectAll(".tick line")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change tick line weight
    .call(g => g.select(".tick:last-of-type text").clone()
        .attr("x", -width/2)
        .attr("y", 30)
        .attr("text-anchor", "start")
        .attr("font-weight", "bold")
        .text("Number of Nodes"));

    // .call(g => g.select(".domain").remove())

  // SVG
  const svg = d3
    .create('svg')
    .attr('width', width)
    .attr('height', height);

  // Back grid

   const line = d3.line().curve(d3.curveBasis)

   let axarr = [0.1, 0.01, 1, 10, 100]
          // let axarr = [0.1, 1, 10, 100]
          for (let ax of axarr){
            svg.append("path")
              .attr("class", "back_grid")
              .attr("stroke", "#ccc")
              .attr("stroke-dasharray", "5 3")
              .attr("stroke-weight", 5)
              .attr("d", line([[0+ margin.left, y(ax)], [width - margin.right, y(ax)]]));
          }

          let ayarr = [50, 100, 150, 200, 250]
          // let axarr = [0.1, 1, 10, 100]
          for (let ay of ayarr){
            svg.append("path")
              .attr("class", "back_grid")
              .attr("stroke", "#ccc")
              .attr("stroke-dasharray", "5 3")
              .attr("stroke-weight", 5)
              .attr("d", line([[x(ay), margin.bottom], [x(ay), height - margin.top]]));
          }
  
  const gA = svg.selectAll("g").data(Object.entries(data)).join("g")
  svg.append("g")
          .call(xAxis)
  .attr("class", "axis-left");

  // Y-Axis // 
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).ticks(3, "~g").tickFormat(d => `10^${Math.log10(d)}`))
    .attr("class", "axis-left")
    .style("font-size", "16px")
    .call(g => g.select(".domain")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change axis line weight
    .call(g => g.selectAll(".tick line")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change tick line weight
    // .call(g => g.select(".domain").remove())
    .call(g => g.select(".tick:last-of-type text").clone()
        .attr("x", -50)
        .attr("y", -70)
        .attr("text-anchor", "start")
        .attr("font-weight", "bold")
        .text("Runtime (s)"));
   

  
    
   //Generate the Area plot
   const defs = svg.append('defs')
  const linearGradient = defs.append('linearGradient')
    .attr('id', 'linear-gradient');

  linearGradient
    .attr('x1', '0%')
    .attr('y1', '0%')
    .attr('x2', '0%')
    .attr('y2', '100%');


  const areaMax = d3.max(Object.values(data), d => d3.max(d,(i) => i.Runtime_upper));
  const areaMin = d3.min(Object.values(data), d => d3.min(d,(i) => i.Runtime_lower));

  const middleLine = d3.line()
    .x((d) => x(d.Bin))
    .y(d => y(d.Runtime_median));
  const lowerLine = d3.line()
    .x((d) => x(d.Bin))
    .y(d => y(d.Runtime_upper));
  const upperLine = d3.line()
    .x((d) => x(d.Bin))
    .y(d =>y(d.Runtime_lower));
  
  let area = d3.area()
                 .x(d => x(d.Bin))
                 .y0(d=> y(d.Runtime_upper))
                 .y1(d=> y(d.Runtime_lower))
  
   gA.append("path")
     .datum(d=>d)
    // .attr("stroke", "gray")
    // .attr("stroke-width", 1.5)
     .attr("opacity", 0.25)
    // .attr("fill", candColor['degree_ratio'])
     .attr("fill", d=> colors[d[0]])
    .attr("d", d=> area(d[1]))

  // Middle line
  gA.append("path")
      .datum(d=>d)
      .attr("fill", "none")
      .attr("stroke", "black")
      .attr("stroke", d => colors[d[0]])
      .attr("stroke-width", lineWidth)
      .attr("stroke-dasharray", d => 1)
      .attr("stroke-linejoin", "round")
      .attr("stroke-linecap", "round")
      .attr("d", d => middleLine(d[1])); 

    // End line
    gA.append("line")
      .datum(d=>d)
      .attr("x1", d => x(d3.max(d[1], (i) => Number(i.Bin))))  // x position is the max number of nodes for the line
      .attr("y1", y(ymin))    // Y position (top of the SVG)
      .attr("x2", d => x(d3.max(d[1], (i) => Number(i.Bin))))  // same as x1
      .attr("y2", y(500))  
      .attr("opacity", 0.5)
      .attr("stroke", d=> colors[d[0]]) // Line color
      .attr("stroke-width", barWidth) // Line thickness


  
  // Legend
  const dy = 25;
  const legy = 85;
  
  
  gA.append("circle")
    .datum(d => d)
    .attr("cx", margin.left + 20)  
    .attr("cy", (d, i) => legy + dy * i - 2)       
    .attr("r", 8)                        
    .attr("fill", d => colors[d[0]]);

  
    gA.append("text")
        .datum(d=>d)
        .attr("x", margin.left + 35)
        .attr("y", (d,i) => legy + dy *i )
        .attr("font-size", "24px")
        .attr("alignment-baseline", "middle")
        .text(d => categories[d[0]]);
  //
  
  
  const title = Object.keys(data)
  .map(key => fullNames[key])
  .join(' & ')
  
  gA.append("text")
  .attr("x", 250) 
  .attr("y", 20)
  .attr("text-anchor", "middle")
  .style("font-size", "21px")
  .style("font-weight", "bold")
  .text(title);
  
  return svg;
}
)}

function _11(md){return(
md`### Results for relevant AM 

Namely, the top row corresponds to CR minimization (x vars) and bottom to Bendiness Reduction (edge length minimization)`
)}

function _12(layoutCharts){return(
layoutCharts(500, 500, 0).node()
)}

function _13(layoutAllCharts){return(
layoutAllCharts(500, 500, 0).node()
)}

function _layoutCharts(drawAreaPlot,qData,d3){return(
function layoutCharts(width, height, padding=20) {
  /*
  brute forcing laying out charts next to each other
  */
  

      const svgCR = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [0].includes(Number(key)))), width, height, 250)

    const svg1 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [3, 3+9].includes(Number(key)))), width, height, 250)
    const svg2 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [7, 7+9].includes(Number(key)))), width, height, 250)

   const svg3 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [8, 3+9].includes(Number(key)))), width, height, 250)
    const svg4 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [28, 29].includes(Number(key)))), width, height, 250)

    
    // dimensions
    const totalWidth = 600 *5;
    const totalHeight =500 *2;

    // make a container
    const container = d3.create("svg")
      .attr("width", totalWidth)
      .attr("height", totalHeight);

    // Row 1
    container.node().appendChild(svgCR.node());

    svg1.attr("x", (width + padding));
    container.node().appendChild(svg1.node());

  
    svg2.attr("x", 2*(width + padding));
    container.node().appendChild(svg2.node());

    svg3.attr("x", 3*(width + padding));
    container.node().appendChild(svg3.node());

    svg4.attr("x", 4*(width + padding));
    container.node().appendChild(svg4.node());
  

  // Row 2

        const svgBend = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [19, 10].includes(Number(key)))), width, height, 250)

     
  const svg5 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [21, 21+4].includes(Number(key)))), width, height, 250)
  
    const svg6 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [20,20+4].includes(Number(key)))), width, height, 250)

    
    const svg7 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [22, 22+4].includes(Number(key)))), width, height, 250)
  
    const svg8 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [23, 23+4].includes(Number(key)))), width, height, 250)

  

    svgBend.attr("y", height + padding);
    container.node().appendChild(svgBend.node());
      
    svg5.attr("x", width + padding)
        .attr("y", height + padding);
    container.node().appendChild(svg5.node());
  
    svg6.attr("x", 2*(width + padding))
      .attr("y", (height + padding));
    container.node().appendChild(svg6.node());

    svg7.attr("x", 3*(width + padding))
      .attr("y", height+padding);
    container.node().appendChild(svg7.node());

    svg8.attr("x", 4*(width + padding))
      .attr("y", height+padding);
    container.node().appendChild(svg8.node());

  
    return container;
  }
)}

function _layoutAllCharts(drawAreaPlot,qData,d3){return(
function layoutAllCharts(width, height, padding=20) {
  /*
  brute forcing laying out charts next to each other.
  I started brute forcing it because it was supposed to be a few graphs 
only, and not I am committed...
  */
  
    const svgCR = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [0].includes(Number(key)))), width, height, 250)

    const svg1 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [1].includes(Number(key)))), width, height, 250)
    const svg2 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [2].includes(Number(key)))), width, height, 250)

   const svg3 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [3].includes(Number(key)))), width, height, 250)
    const svg4 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [4].includes(Number(key)))), width, height, 250)

    
    // dimensions
    const totalWidth = 500 *5;
    const totalHeight = 500 *6;

    // make a container
    const container = d3.create("svg")
      .attr("width", totalWidth)
      .attr("height", totalHeight);

    // Row 1
    container.node().appendChild(svgCR.node());

    svg1.attr("x", (width + padding));
    container.node().appendChild(svg1.node());

  
    svg2.attr("x", 2*(width + padding));
    container.node().appendChild(svg2.node());

    svg3.attr("x", 3*(width + padding));
    container.node().appendChild(svg3.node());

    svg4.attr("x", 4*(width + padding));
    container.node().appendChild(svg4.node());
  

  // Row 2

        const svgBend = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [5].includes(Number(key)))), width, height, 250)

     
  const svg5 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [6].includes(Number(key)))), width, height, 250)
  
    const svg6 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [7].includes(Number(key)))), width, height, 250)

    
    const svg7 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [8].includes(Number(key)))), width, height, 250)
  
    const svg8 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [28].includes(Number(key)))), width, height, 250)

  

    svgBend.attr("y", height + padding);
    container.node().appendChild(svgBend.node());
      
    svg5.attr("x", width + padding)
        .attr("y", height + padding);
    container.node().appendChild(svg5.node());
  
    svg6.attr("x", 2*(width + padding))
      .attr("y", (height + padding));
    container.node().appendChild(svg6.node());

    svg7.attr("x", 3*(width + padding))
      .attr("y", height+padding);
    container.node().appendChild(svg7.node());

    svg8.attr("x", 4*(width + padding))
      .attr("y", height+padding);
    container.node().appendChild(svg8.node());

    // Row 3

        const svg9 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [10].includes(Number(key)))), width, height, 250)

     
  const svg10 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [11].includes(Number(key)))), width, height, 250)
  
    const svg11 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [12].includes(Number(key)))), width, height, 250)

    
    const svg12= drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [13].includes(Number(key)))), width, height, 250)
  
    const svg13= drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [14].includes(Number(key)))), width, height, 250)

  

    svg9.attr("y", 2*(height + padding));
    container.node().appendChild(svg9.node());
      
    svg10.attr("x", width + padding)
        .attr("y", 2*(height + padding));
    container.node().appendChild(svg10.node());
  
    svg11.attr("x", 2*(width + padding))
      .attr("y", 2*(height + padding));
    container.node().appendChild(svg11.node());

    svg12.attr("x", 3*(width + padding))
      .attr("y", 2*(height + padding));
    container.node().appendChild(svg12.node());

    svg13.attr("x", 4*(width + padding))
      .attr("y", 2*(height + padding));
    container.node().appendChild(svg13.node());

  

  // Row 4 

    const svg14 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [15].includes(Number(key)))), width, height, 250)

     
  const svg15 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [16].includes(Number(key)))), width, height, 250)
  
    const svg16 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [17].includes(Number(key)))), width, height, 250)

    
    const svg17= drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [29].includes(Number(key)))), width, height, 250)
  
    const svg18= drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [19].includes(Number(key)))), width, height, 250)

  

    svg14.attr("y", 3*(height + padding));
    container.node().appendChild(svg14.node());
      
    svg15.attr("x", width + padding)
        .attr("y", 3*(height + padding));
    container.node().appendChild(svg15.node());
  
    svg16.attr("x", 2*(width + padding))
      .attr("y", 3*(height + padding));
    container.node().appendChild(svg16.node());

    svg17.attr("x", 3*(width + padding))
      .attr("y", 3*(height + padding));
    container.node().appendChild(svg17.node());

  

  // Row 5
    const svg19 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [20].includes(Number(key)))), width, height, 250)

     
  const svg20 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [21].includes(Number(key)))), width, height, 250)
  
    const svg21 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [22].includes(Number(key)))), width, height, 250)

    
    const svg22= drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [23].includes(Number(key)))), width, height, 250)
  
    const svg23= drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [24].includes(Number(key)))), width, height, 250)

  

    svg18.attr("y", 4*(height + padding));
    container.node().appendChild(svg18.node());
      
    svg19.attr("x", width + padding)
        .attr("y", 4*(height + padding));
    container.node().appendChild(svg19.node());
  
    svg20.attr("x", 2*(width + padding))
      .attr("y", 4*(height + padding));
    container.node().appendChild(svg20.node());

    svg21.attr("x", 3*(width + padding))
      .attr("y", 4*(height + padding));
    container.node().appendChild(svg21.node());

  
    svg22.attr("x", 4*(width + padding))
      .attr("y", 4*(height + padding));
    container.node().appendChild(svg22.node());

// Row 6
    const svg24 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [25].includes(Number(key)))), width, height, 250)

     
  const svg25 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [26].includes(Number(key)))), width, height, 250)
  
    const svg26 = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [27].includes(Number(key)))), width, height, 250)

  

    svg23.attr("y", 5*(height + padding));
    container.node().appendChild(svg23.node());
      
    svg24.attr("x", width + padding)
        .attr("y", 5*(height + padding));
    container.node().appendChild(svg24.node());
  
    svg25.attr("x", 2*(width + padding))
      .attr("y", 5*(height + padding));
    container.node().appendChild(svg25.node());

  
    svg26.attr("x", 3*(width + padding))
      .attr("y",5*(height + padding));
    container.node().appendChild(svg26.node());


  /*for (let j= 0; j<2; j++){
  for (let i = 0; i < 5;i++){
    let add = drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => [15+i+(j*5)].includes(Number(key)))), width, height, 250)
     add.attr("x", i*(width + padding))
      .attr("y", (3+j)*(height + padding));
      container.node().appendChild(add.node());
  }
}*/
  
    return container;
  }
)}

function _name(qData){return(
function name(params) {
  //const data = Object.fromEntries(Object.entries(qData).filter(([key]) => [5, 19, 13, 21].includes(Number(key))));
  const data = Object.fromEntries(Object.entries(qData))
    
  // Figure out xmax
  //const result = d3.max(d3.max(Object.values(data)), (d) => Number(d.Nodes))
  //const result = d3.max(Object.values(data))

  // Figure out ymax
  return data
}
)}

function _17(md){return(
md`## Improvement by Design Constraints

Below are the charts showing improvement by design constraints. `
)}

function _medians_dc(__query,FileAttachment,invalidation){return(
__query(FileAttachment("medians_dc@1.csv"),{from:{table:"medians_dc"},sort:[],slice:{to:null,from:null},filter:[],select:{columns:null}},invalidation)
)}

function _dc_data_raw(FileAttachment){return(
FileAttachment("medians_dc@1.csv").csv()
)}

function _dc_data(d3,dc_data_raw){return(
Object.fromEntries(d3.group(dc_data_raw, d => d.combo_idx))
)}

function _dc_names(){return(
[
  "Nwt+CR", "Nwt+BR", "Ewt+CR", "Ewt+BR", "Emph+CR", "Emph+BR", 
  "SLe+CR", "SLe+BR", "StrE+CR", "StrE+BR", "Stream+CR", "Stream+BR", 
  "Group+CR", "Group+BR", "Fix+CR", "Fix+BR"
]
)}

function _color_dc(){return(
[
  '#71b7a9', '#71b7a9', // Darker Teal
  '#e5e58c', '#e5e58c', // Darker Pale Yellow
  '#9e92c2', '#9e92c2', // Darker Lavender
  '#e76b5c', '#e76b5c', // Darker Coral
  '#5f98b9', '#5f98b9', // Darker Light Blue
  '#e0944e', '#e0944e', // Darker Orange
  '#94c751', '#94c751', // Darker Light Green
  '#e6a9c8', '#e6a9c8', // Darker Pink
  '#bfbfbf', '#bfbfbf', // Darker Light Gray
  '#9e649d', '#9e649d'  // Darker Purple
]
)}

function _23(drawLinePlot,dc_data){return(
drawLinePlot(Object.fromEntries(Object.entries(dc_data).filter(([key]) => [0,2,4, 6,8,10, 12, 14].includes(Number(key)))), 450, 500)
)}

function _24(drawLinePlot,dc_data){return(
drawLinePlot(Object.fromEntries(Object.entries(dc_data).filter(([key]) => [1,3,5, 7,9,11, 13, 15].includes(Number(key)))), 450, 500)
)}

function _drawLinePlot(d3,color_dc,dc_names){return(
function drawLinePlot(data, width, height){
  
  const margin = { top: 50, right: 100, bottom: 50, left: 50 };
  const lineWidth = 3;

  
  // scale
  let x = d3.scaleLinear()
    .domain([0, 240])
    .range([margin.left, width - margin.right]);

  
  const ymax = Math.log(10);
  
  let y = d3.scaleLinear()
    .domain([-5.1,ymax])
    .range([height - margin.bottom, margin.top])
  
  const xAxis = g => g
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x).ticks(5))
    // .call(g => g.select(".domain").remove())

  
  // make svg    
  const svg = d3
    .create('svg')
    .attr('width', width)
    .attr('height', height);

  
  const g = svg.selectAll("g").data(Object.entries(data)).join("g")
  svg.append("g")
          .call(xAxis)
  .attr("class", "axis-left");

  // Y-Axis
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).tickValues([Math.log(10), Math.log(3), Math.log(2), Math.log(1), Math.log(1/2.0),  Math.log(1/3.0), Math.log(1/100.0)])
        .tickFormat(x => Math.round(Math.exp(x)*100.0)/100.0 +"x"))
    .attr("class", "axis-left")
        .call(g => g.select(".domain")
              .attr("stroke-width", 2))
        .call(g => g.selectAll(".tick line")
          .filter(d => d === 0)
          .clone()
            .attr("x2", width - margin.right - margin.left)
            .attr("stroke", "#404040")
            .attr("stroke-width", 2))
        .call(g => g.append("text")
            .attr("fill", "#000")
            .attr("x", 5)
            .attr("y", margin.top)
            .attr("dy", "0.32em")
            .attr("text-anchor", "start")
            .attr("font-weight", "bold")
            .text("Longer"))
        .call(g => g.append("text")
              .attr("fill", "#000")
              .attr("x", 5)
              .attr("y", height - margin.bottom - 10)
              .attr("dy", "0.32em")
              .attr("text-anchor", "start")
              .attr("font-weight", "bold")
              .text("Shorter"))
  
    // make the line plot
      const middleLine = d3.line()
         .x((d) => x(d.bins))
         .y(d => y(d.lnAoB));
     
      /*g.selectAll("path")
        .datum(d=>d)
        .join("path")
         .attr("fill", "none")
         .attr("stroke-width", (d) => 1)
         .attr("stroke-linejoin", "round")
         .attr("stroke-linecap", "round")
         .attr("d", d=> middleLine(d[1]));*/

    // Middle line
    g.append("path")
      .datum(d=>d)
      .attr("fill", "none")
      .attr("stroke", "black")
      .attr("stroke", d => color_dc[d[0]])
      .attr("stroke-width", lineWidth)
      .attr("stroke-linejoin", "round")
      .attr("stroke-linecap", "round")
      .attr("d", d => middleLine(d[1])); 

   
  // Legend
  const dy = 25;
  const legy = 80;
  
  
  g.append("circle")
    .datum(d => d)
    .attr("cx", width - margin.right + 20)  
    .attr("cy", (d, i) => legy + dy * i)       
    .attr("r", 8)                        
    .attr("fill", d => color_dc[d[0]]);

  
    g.append("text")
        .datum(d=>d)
        .attr("x", width - margin.right + 30)
        .attr("y", (d,i) => legy + 0.5 + dy * i )
        .attr("font-size", "14px")
        .attr("alignment-baseline", "middle")
        .text(d => dc_names[d[0]]);

  
  return svg.node();
}
)}

function _26(debug){return(
debug()
)}

function _27(md){return(
md`## Hybrid Evaluation`
)}

function _data_hy_raw(FileAttachment){return(
FileAttachment("combo_data.csv").csv()
)}

function _hy_data(d3,data_hy_raw){return(
Object.fromEntries(d3.group(data_hy_raw, d => d.combo_id))
)}

function _hy_data_colors(){return(
{
  // ["#4269d0","#efb118","#ff725c","#6cc5b0","#3ca951","#ff8ab7","#a463f2","#97bbf5","#9c6b4e","#9498a0"]
  // turbo: ["#23171b","#4860e6","#2aabee","#2ee5ae","#6afd6a","#c0ee3d","#feb927","#fe6e1a","#c2270a","#900c00"]
  // SymN group
  SymN1: "#7c8fd6",
  SymN2: "#eac96a",
  SymN3: "#f28d7b",
  SymN4: "#90d3c5",
  SymN5: "#6cbf7c",
  SymN6: "#f7a6c6",
  "NSym+Seq": "#9c6b4e",
  "CR+Symn": "#23171b",

  // Len group
  Len1: "#7c8fd6",
  Len2: "#eac96a",
  Len3: "#f28d7b",
  Len4: "#90d3c5",
  Len5: "#6cbf7c",
  Len6: "#f7a6c6",
  LenSeq: "#9c6b4e",
  "CR+Len": "#23171b",

  // Planar group
  Planar1: "#7c8fd6",
  Planar2: "#eac96a",
  Planar3: "#f28d7b",
  Planar4: "#90d3c5",
  Planar5: "#6cbf7c",
  Planar6: "#f7a6c6",
  "CR+Planar": "#23171b",

  // MinMax group
  MinMax1: "#7c8fd6",
  MinMax2: "#eac96a",
  MinMax3: "#f28d7b",
  MinMax4: "#90d3c5",
  MinMax5: "#6cbf7c",
  MinMax6: "#f7a6c6",
  "CR+MinMax": "#23171b",

  // Angle group
  Angle1: "#7c8fd6",
  Angle2: "#eac96a",
  Angle3: "#f28d7b",
  Angle4: "#90d3c5",
  Angle5: "#6cbf7c",
  Angle6: "#f7a6c6",
  AngleSeq: "#9c6b4e",
  "CR+Angle": "#23171b",

  // CR group
  CR: "#7c8fd6",
  "Bend (fix)": "#eac96a"
}
)}

function _31(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Sym"))), 500, 600, 60, 2).node()
)}

function _32(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Len"))), 500, 600, 135, 19).node()
)}

function _33(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Plan"))), 500, 600, 175, 7.5).node()
)}

function _34(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Angle"))), 500, 600, 55, 4).node()
)}

function _drawDiffPlot(d3,hy_data_colors){return(
function drawDiffPlot(data, width, height, xmax, ymax){

  // properties
  const margin = { top: 50, right: 50, bottom: 50, left: 50 };

  //specify later

  // props
  const lineWidth = 3;
  const barWidth = 0;
  const axisColor = "#404040"
  
  //const xmax = d3.max(d3.max(Object.values(data)), (d) => Number(d.Nodes))

  let x = d3.scaleLinear()
    .domain([10, xmax])
    .range([margin.left, width - margin.right]);

  // y val
  //const ymax = d3.max(Object.entries(data), d => d3.max(d[1],i=> i.Runtime_upper));
  
  //const ymax = d3.max(Object.values(data), d => d3.max(d, (i) => i.objval_diff));
  ///const ymin = d3.min(Object.values(data), d => d3.min(d, (i) => i.Runtime_lower));
  const ymin = 0.0017;
  
  let y = d3.scaleLog()
    .domain([ymin,600])
    .range([height - margin.bottom, margin.top])

  let y_lin = d3.scaleLinear()
    .domain([0, ymax])
    .range([height - margin.bottom, margin.top])
  
  const xAxis = g => g
    .attr("transform", `translate(0,${height - margin.bottom + 10})`)
    .style("font-size", "16px")
    .call(d3.axisBottom(x).ticks(5))  
    .call(g => g.select(".domain")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change axis line weight
    .call(g => g.selectAll(".tick line")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change tick line weight
    .call(g => g.select(".tick:last-of-type text").clone()
        .attr("x", -width/2)
        .attr("y", 30)
        .attr("text-anchor", "start")
        .attr("font-weight", "bold")
        .text("Number of Nodes"));

    // .call(g => g.select(".domain").remove())

  // SVG
  const svg = d3
    .create('svg')
    .attr('width', width)
    .attr('height', height);

  // Back grid

   const line = d3.line().curve(d3.curveBasis)

   let axarr = [0.1, 0.01, 1, 10, 100]
          // let axarr = [0.1, 1, 10, 100]
          for (let ax of axarr){
            svg.append("path")
              .attr("class", "back_grid")
              .attr("stroke", "#ccc")
              .attr("stroke-dasharray", "5 3")
              .attr("stroke-weight", 5)
              .attr("d", line([[0+ margin.left, y(ax)], [width - margin.right, y(ax)]]));
          }

          let ayarr = [50, 100, 150, 200, 250]
          // let axarr = [0.1, 1, 10, 100]
          for (let ay of ayarr){
            svg.append("path")
              .attr("class", "back_grid")
              .attr("stroke", "#ccc")
              .attr("stroke-dasharray", "5 3")
              .attr("stroke-weight", 5)
              .attr("d", line([[x(ay), margin.bottom], [x(ay), height - margin.top]]));
          }
  
  const gA = svg.selectAll("g").data(Object.entries(data)).join("g")
  svg.append("g")
          .call(xAxis)
  .attr("class", "axis-left");

  const svg2 = d3
    .create('svg')
    .attr('width', width)
    .attr('height', height); 

  svg2.node().appendChild(svg.node().cloneNode(true))

  const gB = svg2.selectAll("g").data(Object.entries(data)).join("g")
   svg2.append("g")
          .call(xAxis)
  .attr("class", "axis-left");


  // Y-Axis // 
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).ticks(3, "~g").tickFormat(d => `10^${Math.log10(d)}`))
    .attr("class", "axis-left")
    .style("font-size", "16px")
    .call(g => g.select(".domain")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change axis line weight
    .call(g => g.selectAll(".tick line")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change tick line weight
    // .call(g => g.select(".domain").remove())
    .call(g => g.select(".tick:last-of-type text").clone()
        .attr("x", -50)
        .attr("y", -90)
        .attr("text-anchor", "start")
        .attr("font-weight", "bold")
        .text("Runtime (s)"));


  
  // Y-Axis Obj Val // 
  svg2.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y_lin).ticks(3, "~g"))
    .attr("class", "axis-left")
    .style("font-size", "16px")
    .call(g => g.select(".domain")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change axis line weight
    .call(g => g.selectAll(".tick line")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change tick line weight
    // .call(g => g.select(".domain").remove())
    .call(g => g.select(".tick:last-of-type text").clone()
        .attr("x", width-50)
        .attr("y", -90)
        .attr("text-anchor", "start")
        .attr("font-weight", "bold")
        .text("ObjVal Diff"));

  const middleLine = d3.line()
    .x((d) => x(d.Bin))
    .y(d => y(d.TotalRuntime_median));

    const objVal = d3.line()
    .x((d) => x(d.Bin))
    .y(d => y_lin(d.objval_diff));

  // Middle line
  gA.append("path")
      .datum(d=>d)
      .attr("fill", "none")
      .attr("stroke", "black")
      .attr("stroke", d=> hy_data_colors[d[0]])
      .attr("stroke-width", lineWidth)
      .attr("stroke-dasharray", d => 1)
      .attr("stroke-linejoin", "round")
      .attr("stroke-linecap", "round")
      .attr("d", d => middleLine(d[1])); 

   gB.append("path")
      .datum((d, i)=>d)
      .attr("fill", "none")
      .attr("stroke", "black")
      .attr("stroke", d=> hy_data_colors[d[0]])
      .attr("stroke-width", lineWidth)
      .attr("stroke-dasharray", d => 1)
      .attr("stroke-linejoin", "round")
      .attr("stroke-linecap", "round")
      .attr("opacity", 0.7)
      .attr("stroke-dasharray", (d,i) => `${5*(i%2)} ${5*((i%2)+1)}`)
      .attr("d", d => objVal(d[1])); 

  
  
  // Legend
  const dy = 25;
  const legy = 300;
  
  
  gB.append("circle")
    .datum(d => d)
    .attr("cx", width - margin.right - 50)  
    .attr("cy", (d, i) => legy + dy * i - 2)       
    .attr("r", 8)                        
    .attr("fill", d => hy_data_colors[d[0]]);

  
    gB.append("text")
        .datum(d=>d)
        .attr("x", width - margin.right - 35)
        .attr("y", (d,i) => legy + dy *i )
        .attr("font-size", "18px")
        .attr("alignment-baseline", "middle")
        .text(d => d[0]);
  //
  
  
  /*const title = Object.keys(data)
  .map(key => fullNames[key])
  .join(' & ')
  
  gA.append("text")
  .attr("x", 250) 
  .attr("y", 20)
  .attr("text-anchor", "middle")
  .style("font-size", "21px")
  .style("font-weight", "bold")
  .text(title);
  */
  
  
  const container = d3
    .create('svg')
    .attr('width', 2* width)
    .attr('height', height); 

  container.node().appendChild(svg.node());

  svg2.attr("x", width);
  container.node().appendChild(svg2.node());

  
  return container;
}
)}

function _debug(dc_data){return(
function debug(){

  let g =  Object.fromEntries(Object.entries(dc_data).filter(([key]) => [0].includes(Number(key))));
  return g
}
)}

export default function define(runtime, observer) {
  const main = runtime.module();
  function toString() { return this.url; }
  const fileAttachments = new Map([
    ["quantiles@2.csv", {url: new URL("./files/44f6d3069248a69087e9657a128d52ca556f08956885877f45c9be84313a17d2ec2dd1ec3f5e6e728560484ef58eda78d76817fa9eb05366ccf207e0e76b67ed.csv", import.meta.url), mimeType: "text/csv", toString}],
    ["medians_dc@1.csv", {url: new URL("./files/192548652c2edd5d3a1da9db2e11d709f652a87e3440a55e66b8468b980b6752cd55128d604fcf3712a8736a8f55433b596607a8aac8f6f7c60939fd0366da30.csv", import.meta.url), mimeType: "text/csv", toString}],
    ["combo_data.csv", {url: new URL("./files/29f84a3125ae4d60b09d3eac04bb5d8b3d60d023b3f7ad81059db1ad4aa91ba4747a9e07f09c7a5594bfabc22fbc753b83effc6b1f3591941296818d853babe7.csv", import.meta.url), mimeType: "text/csv", toString}]
  ]);
  main.builtin("FileAttachment", runtime.fileAttachments(name => fileAttachments.get(name)));
  main.variable(observer()).define(["md"], _1);
  main.variable(observer("quantiles")).define("quantiles", ["__query","FileAttachment","invalidation"], _quantiles);
  main.variable(observer("fullNames")).define("fullNames", _fullNames);
  main.variable(observer("categories")).define("categories", _categories);
  main.variable(observer("colors")).define("colors", _colors);
  main.variable(observer("data")).define("data", ["FileAttachment"], _data);
  main.variable(observer()).define(["md"], _7);
  main.variable(observer("qData")).define("qData", ["d3","data"], _qData);
  main.variable(observer()).define(["drawAreaPlot","qData"], _9);
  main.variable(observer("drawAreaPlot")).define("drawAreaPlot", ["d3","colors","categories","fullNames"], _drawAreaPlot);
  main.variable(observer()).define(["md"], _11);
  main.variable(observer()).define(["layoutCharts"], _12);
  main.variable(observer()).define(["layoutAllCharts"], _13);
  main.variable(observer("layoutCharts")).define("layoutCharts", ["drawAreaPlot","qData","d3"], _layoutCharts);
  main.variable(observer("layoutAllCharts")).define("layoutAllCharts", ["drawAreaPlot","qData","d3"], _layoutAllCharts);
  main.variable(observer("name")).define("name", ["qData"], _name);
  main.variable(observer()).define(["md"], _17);
  main.variable(observer("medians_dc")).define("medians_dc", ["__query","FileAttachment","invalidation"], _medians_dc);
  main.variable(observer("dc_data_raw")).define("dc_data_raw", ["FileAttachment"], _dc_data_raw);
  main.variable(observer("dc_data")).define("dc_data", ["d3","dc_data_raw"], _dc_data);
  main.variable(observer("dc_names")).define("dc_names", _dc_names);
  main.variable(observer("color_dc")).define("color_dc", _color_dc);
  main.variable(observer()).define(["drawLinePlot","dc_data"], _23);
  main.variable(observer()).define(["drawLinePlot","dc_data"], _24);
  main.variable(observer("drawLinePlot")).define("drawLinePlot", ["d3","color_dc","dc_names"], _drawLinePlot);
  main.variable(observer()).define(["debug"], _26);
  main.variable(observer()).define(["md"], _27);
  main.variable(observer("data_hy_raw")).define("data_hy_raw", ["FileAttachment"], _data_hy_raw);
  main.variable(observer("hy_data")).define("hy_data", ["d3","data_hy_raw"], _hy_data);
  main.variable(observer("hy_data_colors")).define("hy_data_colors", _hy_data_colors);
  main.variable(observer()).define(["drawDiffPlot","hy_data"], _31);
  main.variable(observer()).define(["drawDiffPlot","hy_data"], _32);
  main.variable(observer()).define(["drawDiffPlot","hy_data"], _33);
  main.variable(observer()).define(["drawDiffPlot","hy_data"], _34);
  main.variable(observer("drawDiffPlot")).define("drawDiffPlot", ["d3","hy_data_colors"], _drawDiffPlot);
  main.variable(observer("debug")).define("debug", ["dc_data"], _debug);
  return main;
}
