## Supplement to "CINDER: An expressive framework for optimal layered graph layouts"

Document author: Connor Wilson

In brief, this supplemental material contains:

* A folder containing our code, including the implementation of CINDER and our evaluation code
* A full version of the paper including appendices
* All results data, layouts, and code used to analyze the results and generate the paper figures

### Code Organization

This repository contains all of our code used for our experiments and case study.
The repo is structured as follows:

* `layered-crossing-minimization` contains the all code to read/draw graph data and optimize MIP models. `optimization.py` contains the full implementation of CINDER and `vis.py` contains our graph drawing implementation.
* `layered-opt-experiments` contains code used in our evaluations, and code used to generate the layouts used in paper figures.

In `layered-opt-experiments`, the code used to run our evaluation can be found:
* `experiments/CINDER_aesthetic_metrics/exp.py` runs the solo and linear combinations of all metrics detailed in section 5
* `experiments/CINDER_hybrid/hybrid_exp.py` runs the all hybrid combinations of metrics
* `experiments/CINDER_sequential/exp.py` runs the all sequential combinations of metrics
* `CINDER_case_study.py` runs all code for the case study model comparison evaluation described in section 6
* `CINDER_paper_layouts.py` runs the code that generates the other layouts, used in figs. 1 and 2
* `experiments/random_graph_generation` contains the code used to generate the random graphs used in our dataset
	* the specific function is `generate_three_to_two_dataset()`

### Data Analysis & Figure Code Organization

`Data-Wrangling-Figure-Making` contains code used to create our results figures and copies of the paper figures.
The data was formatted with the jupyter notebook `FigureWorkSketching.ipynb` and the `Observable-Figure-Code` folder contains a copy of the observable notebook used to create figures.
`Figures` contains the figures themselves.

### Using CINDER

First, install the optimization library by navigating to `layered-crossing-minimization` and running `pip install .`

CINDER models can be created by importing `LayeredOptimizer` from `layered_optimization.optimization` and optimized by calling `optimize_layout()`. `LayeredOptimizer` accepts as input a `LayeredGraph` object which is defined in `layered_optimization.graph` and can be created by reading in data using `read()` from `layered_optimization.read_data`.

See the following example for how to apply the different aesthetic metrics and combination techniques outlined in our paper (note: to run the actual code, a Gurobi license is required, which can be obtained for free for academic use. See [https://www.gurobi.com/downloads](https://www.gurobi.com/downloads)):

```python
from layered_optimization.optimization import LayeredOptimizer
from layered_optimization import read_data

g = read_data.read("path-to-graph-data")
opt = LayeredOptimizer(g)

opt.optimize_layout(crossing_minimization=True)
opt.optimize_layout(edge_length_minimization=True)
opt.optimize_layout(crossing_angle=True)
opt.optimize_layout(horizontal_edge_symmetry=True)
opt.optimize_layout(vertical_edge_symmetry=True)
opt.optimize_layout(rotation_edge_symmetry=True)
opt.optimize_layout(fairness_constraints=True, fairness_metric="crossings")
opt.optimize_layout(fairness_constraints=True, fairness_metric="edge_length")
opt.optimize_layout(bend_minimization=True)
opt.optimize_layout(min_max_crossings=True)
opt.optimize_layout(planarization=True)
```

To use our different combination techniques:
```python
# Sequential method:
opt.optimize_layout(crossing_minimization=True)
opt.optimize_layout(edge_length_minimization=True, fix_c_vars=True)

# Combined method: use gamma arguments to set constants C
opt.optimize_layout(crossing_minimization=True, edge_length_minimization=True, gamma_crossings=3, gamma_edgelength=2)

# Hybrid method: use hybrid_constraints, save output of first optimization to a variable
res = opt.optimize_layout(crossing_minimization=True)
opt.optimize_layout(edge_length_minimization=True, hybrid_constraints=[("crossings", 1.1 * res.metrics.crossings)])
```

More advanced models are possible. The following is our CINDER-STACK implementation:
```python
opt.optimize_layout(planarization=True, min_max_crossings=True, crossing_minimization=True, gamma_crossings=0.5)
opt.optimize_layout(fix_c_vars=True, edge_length_minimization=True, horizontal_edge_symmetry=True, gamma_edgelength=0.5, streamline=True, anchor_proximity=0.5)
opt.optimize_layout(fix_c_vars=True, ca_use_tangent=True, fix_horizontal_edge_symmetry=True, bend_minimization=True, crossing_angle=True, hybrid_constraints=[("edge_length", r2.metrics.length * 1.12)], streamline=True, anchor_proximity=0.5)
opt.optimize_layout(fix_x_vars=True, fix_edge_bends=True, fix_crossing_angle=True, ca_use_tangent=True, edge_length_minimization=True, fix_horizontal_edge_symmetry=True, streamline=True, anchor_proximity=0.5)
```
