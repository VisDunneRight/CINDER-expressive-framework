const _0 = (md) => {
return (
md`# Expanded Aesthetic Criteria for Layered Graphs using ILP Optimization

This notebook contains the visualizations for the results on an experiment focused on modeling and benchmarking optimization models for several aesthetic criteria for layouts of layered graphs. 

## Data

Below is the processed experiment data. `
)
};

const _109 = async function quantiles(FileAttachment){return(
await FileAttachment("quantiles@2.csv").csv({typed: "auto"})
)};

const _1391 = async function quantiles_by_group(FileAttachment){return(
await FileAttachment("quantiles_by_group.csv").csv({typed: "auto"})
)};

const _1146 = function fullNames(){return(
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
)};

const _178 = function categories(){return(
[
  {"name": "Bend", "exps": ["am/CR+Bend", "hy/CR+Bend", "sq/CR+Bend", "am/Bend"]},
  {"name": "Angle", "exps": ["am/CR+Angle", "hy/CR+Angle", "sq/CR+Angle", "am/Angle"]},
  {"name": "Planar", "exps": ["am/CR+Planar", "hy/CR+Planar", "hy/Planar+CR", "sq/CR+Planar", "sq/Planar+CR", "am/Planar"]},
  {"name": "MinMax", "exps": ["am/CR+MinMax", "hy/CR+MinMax", "hy/MinMax+CR", "sq/CR+MinMax", "sq/MinMax+CR", "am/MinMax"]},
  {"name": "BendMin", "exps": ["am/CR+BendMin", "hy/CR+BendMin", "hy/BendMin+CR", "sq/CR+BendMin", "sq/BendMin+CR", "am/BendMin"]},
  {"name": "SymN", "exps": ["am/CR+SymN", "hy/CR+SymN", "hy/SymN+CR", "sq/CR+SymN", "sq/SymN+CR"]},
  {"name": "SymH", "exps": ["am/CR+SymH", "hy/CR+SymH", "hy/SymH+CR", "sq/CR+SymH", "sq/SymH+CR", "am/SymH"]},
  {"name": "SymV", "exps": ["am/CR+SymV", "hy/CR+SymV", "hy/SymV+CR", "sq/CR+SymV", "sq/SymV+CR", "am/SymV"]},
  {"name": "SymR", "exps": ["am/CR+SymR", "hy/CR+SymR", "hy/SymR+CR", "sq/CR+SymR", "sq/SymR+CR", "am/SymR"]},
  {"name": "CRFair", "exps": ["am/CR+CRFair", "hy/CR+CRFair", "hy/CRFair+CR", "sq/CR+CRFair", "sq/CRFair+CR", "am/CRFair"]},
  {"name": "BendFair", "exps": ["am/CR+BendFair", "hy/CR+BendFair", "hy/BendFair+CR", "sq/CR+BendFair", "sq/BendFair+CR", "am/BendFair"]},
  {"name": "Crossings", "exps": ["am/CR"]},
]
)};

const _428 = function colors_old(){return(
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
)};

const _1389 = function colors(categories){return(
Object.fromEntries(
  categories
    .flatMap(c => c.exps)
    .map(v => [v, v.includes("am") && v.includes("+") ? "#4E79A7" : v.includes("hy") ? "#F28E2B" : v.includes("sq") ? "#E15759" : "#59A14F"])
)
)};

const _1390 = function names(categories){return(
Object.fromEntries(
  categories
    .flatMap(c => c.exps)
    .map(v => [v, v.includes("am") && v.includes("+") ? "Combination" : v.includes("hy") ? "Hybrid" : v.includes("sq") ? "Sequential" : "Solo"])
)
)};

const _112 = function data(FileAttachment){return(
FileAttachment("quantiles.csv").csv()
)};

const _1413 = function solo_data(FileAttachment){return(
FileAttachment("solo_quantiles.csv").csv()
)};

const _688 = (md) => {
return (
md`## Results per Aesthetic Criteria
This section highlights the results for the models that optimize for each of the aesthetic criteria. 

**Note:** Throughout the design and experiment process, we did not know how we would group the graphs for final figures (namely in respect to which lines would be in the same chart and what x-axis cut-offs would be used).`
)
};

const _101 = function qData(d3,data){return(
Object.fromEntries(d3.group(data, d => d.combo_id))
)};

const _1395 = function qbgData(d3,quantiles_by_group){return(
Object.fromEntries(d3.group(quantiles_by_group, d => d.combo_id))
)};

const _1417 = function qSoloData(d3,solo_data){return(
Object.fromEntries(d3.group(solo_data, d => d.combo_id))
)};

const _117 = function(drawAreaPlot,qData,categories){return(
drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "Planar")?.exps).includes(key))), 600, 500, 250, "Planar").attr("transform", "translate(10, 20)").node()
)};

const _1394 = function(drawSimpleLine,qbgData,categories){return(
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "Planar")?.exps).includes(key))), 400, 500, 150, "Planar")
)};

const _1397 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "Planar")?.exps).includes(key))), 300, 250, 250, "Planar").node()
)
};

const _98 = function drawAreaPlot(d3,colors,names){return(
function drawAreaPlot(data, width, height, xmax, title){

  // properties
  const margin = { top: 50, right: 50, bottom: 50, left: 50 };

  //specify later

  // props
  const lineWidth = 5;
  const barWidth = 5;
  const axisColor = "#404040"

  // scale - confirm with Connor if need to resize per chart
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
          for (let ay of x.ticks(5)){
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
      .attr("y2", y(550))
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
        .text(d => names[d[0]]);
  //


  // const title = Object.keys(data)
  // .map(key => fullNames[key])
  // .join(' & ')

  gA.append("text")
  .attr("x", 250)
  .attr("y", 20)
  .attr("text-anchor", "middle")
  .style("font-size", "21px")
  .style("font-weight", "bold")
  .text(title);

  return svg;
}
)};

const _1396 = function drawMedianPlot(d3,colors){return(
function drawMedianPlot(data, width, height, xmax, title, printtitle){

  console.log(data);
  // properties
  const margin = { top: 50, right: 50, bottom: 50, left: 50 };

  //specify later

  // props
  const lineWidth = 4;
  const endBarWidth = 3;
  const axisColor = "#404040"

  // scale - confirm with Connor if need to resize per chart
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
    .style("font-size", "13px")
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

   let axarr = [0.01, 1, 100]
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
          for (let ay of x.ticks(5)){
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
    .style("font-size", "13px")
    .call(g => g.select(".domain")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change axis line weight
    .call(g => g.selectAll(".tick line")
          .style("stroke-width", "3px")
          .style("stroke", axisColor)) // Change tick line weight
    // svg.append("g")
    // .call(g => g.select(".domain").remove())
    // .call(g => g.select(".tick:last-of-type text").clone()
    //     .attr("x", -50)
    //     .attr("y", -70)
    //     .attr("text-anchor", "start")
    //     .attr("font-weight", "bold")
    //     .text("Runtime (s)"));


   //Generate the Area plot
   const defs = svg.append('defs')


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
     .attr("opacity", 0.15)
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
      .attr("y2", y(550))
      .attr("opacity", 0.5)
      .attr("stroke", d=> colors[d[0]]) // Line color
      .attr("stroke-width", endBarWidth) // Line thickness

  //

    if (printtitle){
       gA.append("text")
        .attr("x", width / 2)
        .attr("y", 40)
        .attr("text-anchor", "middle")
        .style("font-size", "20px")
        .style("font-weight", "bold")
        .text(title);
    }

  return svg;
}
)};

const _1392 = function drawSimpleLine(d3,colors){return(
function drawSimpleLine(data, width, height, xmax, title) {

  // properties
  const margin = { top: 50, right: 50, bottom: 50, left: 50 };

  //specify later

  // props
  const lineWidth = 4;
  const barWidth = 5;
  const axisColor = "#404040"

  let axarr = Array.from(new Array(Math.floor(xmax / 50)), (x, i) => (i + 1) * 50);
  let ayarr = [-2, -1, 0, 1, 2];

  let x = d3.scaleLinear()
    .domain([0, xmax])
    .range([margin.left, width - margin.right]);

  const ymin = d3.min(Object.values(data), d => d3.min(d, (i) => i.diff_from_mean));
  const ymax = d3.max(Object.values(data), d => d3.max(d, (i) => i.diff_from_mean));

  let y = d3.scaleLinear()
    .domain([-2, 2])
    .nice()
    .range([height - margin.bottom, margin.top])

  const xAxis = g => g
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .style("font-size", "16px")
    .call(d3.axisBottom(x).tickValues(axarr))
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


    for (let ay of ayarr){
      svg.append("path")
        .attr("class", "back_grid")
        .attr("stroke", "#ccc")
        .attr("stroke-dasharray", "5 3")
        .attr("stroke-weight", 5)
        .attr("d", line([[0+ margin.left, y(ay)], [width - margin.right, y(ay)]]));
    }

  // let ayarr = [50, 100, 150, 200, 250]
  // let axarr = [0.1, 1, 10, 100]
  for (let ax of axarr){
    if (ax <= xmax) {
      svg.append("path")
        .attr("class", "back_grid")
        .attr("stroke", "#ccc")
        .attr("stroke-dasharray", "5 3")
        .attr("stroke-weight", 5)
        .attr("d", line([[x(ax), margin.bottom], [x(ax), height - margin.top]]));
    }
  }

  const gA = svg.selectAll("g").data(Object.entries(data)).join("g")
  svg.append("g")
          .call(xAxis)
  .attr("class", "axis-left");

  // 0-line
   svg.append("line")
    .attr("x1", margin.left)
    .attr("x2", width - margin.right)
    .attr("y1", y(0))
    .attr("y2", y(0))
    .attr("stroke", "currentColor")
    .attr("stroke-width", "2px")
    .attr("stroke-opacity", 0.8);

  // Y-Axis //
  svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y).tickValues(ayarr))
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
        .attr("y", -30)
        .attr("text-anchor", "start")
        .attr("font-weight", "bold")
        .text("Difference from Mean"));




  const middleLine = d3.line()
    .x((d) => x(d.Bin))
    .y(d => y(d.diff_from_mean));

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


  // Legend
  const dy = 25;
  const legy = 85;


  // gA.append("circle")
  //   .datum(d => d)
  //   .attr("cx", margin.left + 20)
  //   .attr("cy", (d, i) => legy + dy * i - 2)
  //   .attr("r", 8)
  //   .attr("fill", d => colors[d[0]]);


  //   gA.append("text")
  //       .datum(d=>d)
  //       .attr("x", margin.left + 35)
  //       .attr("y", (d,i) => legy + dy *i )
  //       .attr("font-size", "18px")
  //       .attr("alignment-baseline", "middle")
  //       .text(d => names[d[0]]);

  gA.append("text")
  .attr("x", 250)
  .attr("y", 20)
  .attr("text-anchor", "middle")
  .style("font-size", "21px")
  .style("font-weight", "bold")
  .text(title);

  return svg.node();
}
)};

const _1398 = (md) => {
return (
md`### All Charts for CINDER Resubmission`
)
};

const _1401 = function(drawAreaPlot,qData,categories){return(
drawAreaPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "Bend")?.exps).includes(key))), 600, 500, 250, "Edge Length").attr("transform", "translate(10, 20)").node()
)};

const _1403 = function(drawSimpleLine,qbgData,categories){return(
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "Bend")?.exps).includes(key))), 200, 500, 50, "Edge Length")
)};

const _1443 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "Bend")?.exps).includes(key))), 400, 340, 250, "Edge Length", true).node()
)
};

const _1444 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "Planar")?.exps).includes(key))), 400, 340, 250, "Planarization", true).node()
)
};

const _1405 = function(drawMedianPlot,qData,categories){return(
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "MinMax")?.exps).includes(key))), 400, 340, 250, "Min-Max Crossings", true).node()
)};

const _1406 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "Angle")?.exps).includes(key))), 400, 340, 250, "Crossing Angle", true).node()
)
};

const _1407 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "BendMin")?.exps).includes(key))), 400, 340, 250, "Edge Bends", true).node()
)
};

const _1408 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "SymH")?.exps).includes(key))), 400, 340, 250, "Horizontal Symmetry", true).node()
)
};

const _1409 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "SymV")?.exps).includes(key))), 400, 340, 250, "Vertical Symmetry", true).node()
)
};

const _1410 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "SymR")?.exps).includes(key))), 400, 340, 250, "Rotation Symmetry", true).node()
)
};

const _1411 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "CRFair")?.exps).includes(key))), 400, 340, 250, "Crossing Fairness", true).node()
)
};

const _1412 = (drawMedianPlot,qData,categories) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qData).filter(([key]) => (categories.find(c => c.name === "BendFair")?.exps).includes(key))), 400, 340, 250, "Edge Length Fairness", true).node()
)
};

const _1430 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "Bend")?.exps).includes(key))), 165, 340, 50, "")
)
};

const _1432 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "Angle")?.exps).includes(key))), 165, 340, 50, "")
)
};

const _1433 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "SymH")?.exps).includes(key))), 240, 340, 100, "")
)
};

const _1435 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "SymV")?.exps).includes(key))), 240, 340, 100, "")
)
};

const _1436 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "SymR")?.exps).includes(key))), 240, 340, 100, "")
)
};

const _1437 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "CRFair")?.exps).includes(key))), 315, 340, 150, "")
)
};

const _1438 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "BendFair")?.exps).includes(key))), 390, 340, 200, "")
)
};

const _1439 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "BendMin")?.exps).includes(key))), 315, 340, 150, "")
)
};

const _1440 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "MinMax")?.exps).includes(key))), 390, 340, 200, "")
)
};

const _1441 = (drawSimpleLine,qbgData,categories) => {
return (
drawSimpleLine(Object.fromEntries(Object.entries(qbgData).filter(([key]) => (categories.find(c => c.name === "Planar")?.exps).includes(key))), 315, 340, 150, "")
)
};

const _1414 = (md) => {
return (
md`### Solo metric runtimes, all charts`
)
};

const _1416 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/Bend")), 400, 340, 250, "Edge Length", true).node()
)
};

const _1419 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/CR")), 400, 340, 250, "Edge Crossings", true).node()
)
};

const _1420 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/Angle")), 400, 340, 250, "Crossing Angle", true).node()
)
};

const _1421 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/SymH")), 400, 340, 250, "Horizontal Symmetry", true).node()
)
};

const _1422 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/SymV")), 400, 340, 250, "Vertical Symmetry", true).node()
)
};

const _1423 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/SymR")), 400, 340, 250, "Rotation Symmetry", true).node()
)
};

const _1424 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/CRFair")), 400, 340, 250, "Crossing Fairness", true).node()
)
};

const _1425 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/BendFair")), 400, 340, 250, "Edge Length Fairness", true).node()
)
};

const _1428 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/BendMin")), 400, 340, 250, "Edge Bends", true).node()
)
};

const _1426 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/MinMax")), 400, 340, 250, "Min-Max Crossings", true).node()
)
};

const _1427 = (drawMedianPlot,qSoloData) => {
return (
drawMedianPlot(Object.fromEntries(Object.entries(qSoloData).filter(([key]) => key=="am/Planar")), 400, 340, 250, "Planarization", true).node()
)
};

const _1100 = (md) => {
return (
md`### Results for relevant AM 

Namely, the top row corresponds to CR minimization (x vars) and bottom to Bendiness Reduction (edge length minimization)`
)
};

const _812 = function(layoutCharts){return(
layoutCharts(500, 500, 0).node()
)};

const _1144 = function(layoutAllCharts){return(
layoutAllCharts(500, 500, 0).node()
)};

const _713 = function layoutCharts(drawAreaPlot,qData,d3){return(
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
)};

const _727 = function layoutAllCharts(drawAreaPlot,qData,d3){return(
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
)};

const _482 = function name(qData){return(
function name(params) {
  //const data = Object.fromEntries(Object.entries(qData).filter(([key]) => [5, 19, 13, 21].includes(Number(key))));
  const data = Object.fromEntries(Object.entries(qData))
    
  // Figure out xmax
  //const result = d3.max(d3.max(Object.values(data)), (d) => Number(d.Nodes))
  //const result = d3.max(Object.values(data))

  // Figure out ymax
  return data
}
)};

const _695 = (md) => {
return (
md`## Improvement by Design Constraints

Below are the charts showing improvement by design constraints. `
)
};

const _964 = async function medians_dc(FileAttachment){return(
await FileAttachment("medians_dc@1.csv").csv({typed: "auto"})
)};

const _950 = function dc_data_raw(FileAttachment){return(
FileAttachment("medians_dc@1.csv").csv()
)};

const _1017 = function dc_data(d3,dc_data_raw){return(
Object.fromEntries(d3.group(dc_data_raw, d => d.combo_idx))
)};

const _970 = function dc_names(){return(
[
  "Nwt+CR", "Nwt+BR", "Ewt+CR", "Ewt+BR", "Emph+CR", "Emph+BR", 
  "SLe+CR", "SLe+BR", "StrE+CR", "StrE+BR", "Stream+CR", "Stream+BR", 
  "Group+CR", "Group+BR", "Fix+CR", "Fix+BR"
]
)};

const _968 = function color_dc(){return(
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
)};

const _953 = function(drawLinePlot,dc_data){return(
drawLinePlot(Object.fromEntries(Object.entries(dc_data).filter(([key]) => [0,2,4, 6,8,10, 12, 14].includes(Number(key)))), 450, 500)
)};

const _1080 = function(drawLinePlot,dc_data){return(
drawLinePlot(Object.fromEntries(Object.entries(dc_data).filter(([key]) => [1,3,5, 7,9,11, 13, 15].includes(Number(key)))), 450, 500)
)};

const _943 = function drawLinePlot(d3,color_dc,dc_names){return(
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
)};

const _991 = function(debug){return(
debug()
)};

const _1233 = (md) => {
return (
md`## Hybrid Evaluation`
)
};

const _1235 = function data_hy_raw(FileAttachment){return(
FileAttachment("combo_data.csv").csv()
)};

const _1245 = function hy_data(d3,data_hy_raw){return(
Object.fromEntries(d3.group(data_hy_raw, d => d.combo_id))
)};

const _1272 = function hy_data_colors(){return(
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
)};

const _1250 = function(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Sym"))), 500, 600, 60, 2).node()
)};

const _1373 = function(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Len"))), 500, 600, 135, 19).node()
)};

const _1383 = function(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Plan"))), 500, 600, 175, 7.5).node()
)};

const _1388 = function(drawDiffPlot,hy_data){return(
drawDiffPlot(Object.fromEntries(Object.entries(hy_data).filter(([key]) => key.includes("Angle"))), 500, 600, 55, 4).node()
)};

const _1258 = function drawDiffPlot(d3,hy_data_colors){return(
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
)};

const _989 = function debug(dc_data){return(
function debug(){

  let g =  Object.fromEntries(Object.entries(dc_data).filter(([key]) => [0].includes(Number(key))));
  return g
}
)};

export default function define(runtime) {
  const main = runtime.module();
  const files = [
    {name: "combo_data.csv", href: "./combo_data.csv", mimeType: "text/csv", lastModified: 1744049520418.782, size: 95978},
    {name: "medians_dc@1.csv", href: "./medians_dc@1.csv", mimeType: "text/csv", lastModified: 1742559112016.967, size: 40880},
    {name: "medians_dc.csv", href: "./medians_dc.csv", mimeType: "text/csv", lastModified: 1742506168501.27, size: 40983},
    {name: "medians_designConstraints.csv", href: "./medians_designConstraints.csv", mimeType: "text/csv", lastModified: 1742505158351.316, size: 40990},
    {name: "quantiles@1.csv", href: "./quantiles@1.csv", mimeType: "text/csv", lastModified: 1741893442574.545, size: 63012},
    {name: "quantiles@2.csv", href: "./quantiles@2.csv", mimeType: "text/csv", lastModified: 1742488677154.488, size: 62911},
    {name: "quantiles.csv", href: "./quantiles.csv", mimeType: "text/csv", lastModified: 1794937518000, size: 101242},
    {name: "quantiles_by_group.csv", href: "./quantiles_by_group.csv", mimeType: "text/csv", lastModified: 1794937518000, size: 96175},
    {name: "solo_quantiles.csv", href: "./solo_quantiles.csv", mimeType: "text/csv", lastModified: 1796502879000, size: 34349}
  ];
  main.builtin("FileAttachment", runtime.fileAttachments(files));
  main.define("cell 0", ["md"], _0);
  main.define("quantiles", ["FileAttachment"], _109);
  main.define("quantiles_by_group", ["FileAttachment"], _1391);
  main.define("fullNames", [], _1146);
  main.define("categories", [], _178);
  main.define("colors_old", [], _428);
  main.define("colors", ["categories"], _1389);
  main.define("names", ["categories"], _1390);
  main.define("data", ["FileAttachment"], _112);
  main.define("solo_data", ["FileAttachment"], _1413);
  main.define("cell 688", ["md"], _688);
  main.define("qData", ["d3","data"], _101);
  main.define("qbgData", ["d3","quantiles_by_group"], _1395);
  main.define("qSoloData", ["d3","solo_data"], _1417);
  main.define("cell 117", ["drawAreaPlot","qData","categories"], _117);
  main.define("cell 1394", ["drawSimpleLine","qbgData","categories"], _1394);
  main.define("cell 1397", ["drawMedianPlot","qData","categories"], _1397);
  main.define("drawAreaPlot", ["d3","colors","names"], _98);
  main.define("drawMedianPlot", ["d3","colors"], _1396);
  main.define("drawSimpleLine", ["d3","colors"], _1392);
  main.define("cell 1398", ["md"], _1398);
  main.define("cell 1401", ["drawAreaPlot","qData","categories"], _1401);
  main.define("cell 1403", ["drawSimpleLine","qbgData","categories"], _1403);
  main.define("cell 1443", ["drawMedianPlot","qData","categories"], _1443);
  main.define("cell 1444", ["drawMedianPlot","qData","categories"], _1444);
  main.define("cell 1405", ["drawMedianPlot","qData","categories"], _1405);
  main.define("cell 1406", ["drawMedianPlot","qData","categories"], _1406);
  main.define("cell 1407", ["drawMedianPlot","qData","categories"], _1407);
  main.define("cell 1408", ["drawMedianPlot","qData","categories"], _1408);
  main.define("cell 1409", ["drawMedianPlot","qData","categories"], _1409);
  main.define("cell 1410", ["drawMedianPlot","qData","categories"], _1410);
  main.define("cell 1411", ["drawMedianPlot","qData","categories"], _1411);
  main.define("cell 1412", ["drawMedianPlot","qData","categories"], _1412);
  main.define("cell 1430", ["drawSimpleLine","qbgData","categories"], _1430);
  main.define("cell 1432", ["drawSimpleLine","qbgData","categories"], _1432);
  main.define("cell 1433", ["drawSimpleLine","qbgData","categories"], _1433);
  main.define("cell 1435", ["drawSimpleLine","qbgData","categories"], _1435);
  main.define("cell 1436", ["drawSimpleLine","qbgData","categories"], _1436);
  main.define("cell 1437", ["drawSimpleLine","qbgData","categories"], _1437);
  main.define("cell 1438", ["drawSimpleLine","qbgData","categories"], _1438);
  main.define("cell 1439", ["drawSimpleLine","qbgData","categories"], _1439);
  main.define("cell 1440", ["drawSimpleLine","qbgData","categories"], _1440);
  main.define("cell 1441", ["drawSimpleLine","qbgData","categories"], _1441);
  main.define("cell 1414", ["md"], _1414);
  main.define("cell 1416", ["drawMedianPlot","qSoloData"], _1416);
  main.define("cell 1419", ["drawMedianPlot","qSoloData"], _1419);
  main.define("cell 1420", ["drawMedianPlot","qSoloData"], _1420);
  main.define("cell 1421", ["drawMedianPlot","qSoloData"], _1421);
  main.define("cell 1422", ["drawMedianPlot","qSoloData"], _1422);
  main.define("cell 1423", ["drawMedianPlot","qSoloData"], _1423);
  main.define("cell 1424", ["drawMedianPlot","qSoloData"], _1424);
  main.define("cell 1425", ["drawMedianPlot","qSoloData"], _1425);
  main.define("cell 1428", ["drawMedianPlot","qSoloData"], _1428);
  main.define("cell 1426", ["drawMedianPlot","qSoloData"], _1426);
  main.define("cell 1427", ["drawMedianPlot","qSoloData"], _1427);
  main.define("cell 1100", ["md"], _1100);
  main.define("cell 812", ["layoutCharts"], _812);
  main.define("cell 1144", ["layoutAllCharts"], _1144);
  main.define("layoutCharts", ["drawAreaPlot","qData","d3"], _713);
  main.define("layoutAllCharts", ["drawAreaPlot","qData","d3"], _727);
  main.define("name", ["qData"], _482);
  main.define("cell 695", ["md"], _695);
  main.define("medians_dc", ["FileAttachment"], _964);
  main.define("dc_data_raw", ["FileAttachment"], _950);
  main.define("dc_data", ["d3","dc_data_raw"], _1017);
  main.define("dc_names", [], _970);
  main.define("color_dc", [], _968);
  main.define("cell 953", ["drawLinePlot","dc_data"], _953);
  main.define("cell 1080", ["drawLinePlot","dc_data"], _1080);
  main.define("drawLinePlot", ["d3","color_dc","dc_names"], _943);
  main.define("cell 991", ["debug"], _991);
  main.define("cell 1233", ["md"], _1233);
  main.define("data_hy_raw", ["FileAttachment"], _1235);
  main.define("hy_data", ["d3","data_hy_raw"], _1245);
  main.define("hy_data_colors", [], _1272);
  main.define("cell 1250", ["drawDiffPlot","hy_data"], _1250);
  main.define("cell 1373", ["drawDiffPlot","hy_data"], _1373);
  main.define("cell 1383", ["drawDiffPlot","hy_data"], _1383);
  main.define("cell 1388", ["drawDiffPlot","hy_data"], _1388);
  main.define("drawDiffPlot", ["d3","hy_data_colors"], _1258);
  main.define("debug", ["dc_data"], _989);
  return main;
}
