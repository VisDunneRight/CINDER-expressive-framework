## Supplement to "CINDER: An expressive framework for optimal layered graph layouts"

Document author: Connor Wilson

In brief, this supplemental material contains:

* A folder containing our code, including the implementation of CINDER and our evaluation code
* A copy of the layouts available at [our website](https://visdunneright.github.io/aesthetic-metrics-gallery/)
* A full version of the paper including appendices, and a copy of only the appendices (CINDER_appendices_only.pdf)
* All results data and code used to analyze the results and generate the paper figures

### Code Organization

This repository contains all of our code used for our experiments and case study.
The repo is structured as follows:

* `src` contains the all code to read/draw graph data and optimize MIP models. `optimization.py` contains the full implementation of CINDER and `vis.py` contains our graph drawing implementation.
* `Rome-Lib` contains the dataset used in our experiments.

The files used to run all of our experiments are located at the root directory. They are:

* `aesthetics_exp.py` runs the aesthetic metric evaluation detailed in section 6 of the paper
* `design_constraints_exp.py` runs the design considerations evaluation detailed in section 6
* `aesthetics_hybrid_exp.py` runs the hybriod constraints evaluation detailed in the appendix, section A
* `paper_graph_layouts.py` runs the code that calculates all graph layouts that appear in the paper (figs. 2 and 5)

### Website Figures

In the supplemental package, we include all website figures for three specific aesthetics (crossing minimization, crossing + edge length, and edge length + angle) in the supplemental material zip. This is to save space. [Our OSF repository](https://osf.io/9cywt/) contains a zipped copy of all image files, or view the images interactively at [visdunneright.github.io/aesthetic-metrics-gallery/](https://visdunneright.github.io/aesthetic-metrics-gallery/).

### Data Analysis & Figure Code Organization

`Figures_and_Data` contains code used to create our results figures, copies of the paper figures, as well as another copy of the results data.
PDF copies of all notebook files are also included for ease of use.

### Guide to Using CINDER

CINDER models can be created by importing `LayeredOptimizer` from `src/optimization.py` and optimized by calling `optimize_layout()`. `LayeredOptimizer` accepts as input a `LayeredGraph` object which is defined in `src/graph.py` and can be created by reading in data using `read()` from `src/read_data.py`.

See the following example for how to apply the different aesthetic metrics and design considerations outlined in our paper (note: to run the actual code, a Gurobi license is required, which can be obtained for free for academic use. See [https://www.gurobi.com/downloads](https://www.gurobi.com/downloads)):

```python
g = read_data.read("path-to-graph-data")
opt = LayeredOptimizer(g)

opt.optimize_layout(crossing_minimization=True)
opt.optimize_layout(edge_length_minimization=True)
opt.optimize_layout(crossing_angle=True)
opt.optimize_layout(symmetry_maximization=True)
opt.optimize_layout(symmetry_maximization_edges=True)
opt.optimize_layout(fairness_constraints=True, fairness_metric="crossings")
opt.optimize_layout(fairness_constraints=True, fairness_metric="edge_length")
opt.optimize_layout(fairness_constraints=True, fairness_metric="edge_length")
opt.optimize_layout(edge_bundling=True)
opt.optimize_layout(min_max_crossings=True)
opt.optimize_layout(planarization=True)

opt.optimize_layout(apply_node_weight_spacing=True)
opt.optimize_layout(apply_edge_weight=True)
opt.optimize_layout(node_focus=True)
opt.optimize_layout(streamline=True)
opt.optimize_layout(constrain_straight_long_arcs=True)
opt.optimize_layout(fix_nodes=True)
opt.optimize_layout()  # same-layer edges are handled by default
opt.optimize_layout(grouping_constraints=True, y_based_group_constraints=True)
```

To use our different combination techniques:

```python
# Sequential method: use fix_x_vars=True
opt.optimize_layout(crossing_minimization=True)
opt.optimize_layout(edge_length_minimization=True, fix_x_vars=True)

# Combined method: use gamma arguments to set constants C
opt.optimize_layout(crossing_minimization=True, edge_length_minimization=True, gamma_crossings=3, gamma_edgelength=2)

# Hybrid method: use hybrid_constraints, save output of first optimization to a variable
res = opt.optimize_layout(crossing_minimization=True)
opt.optimize_layout(edge_length_minimization=True, hybrid_constraints=[("crossings", 1.1 * res.metrics.crossings)])
```

More advanced models are possible. The following is the example model we define in section 7:
```python
r1 = opt.optimize_layout(crossing_minimization=True, planarization=True)
r2 = opt.optimize_layout(edge_length_minimization=True, hybrid_constraints=[("crossings", r1.metrics.crossings), ("planar", r1.metrics.planarization)])
r3 = opt.optimize_layout(symmetry_maximization=True, symmetry_maximization_edges=True, fix_x_vars=True, streamline=True)
r4 = opt.optimize_layout(crossing_angle=True, fix_x_vars=True, streamline=True, hybrid_constraints=[("edge_symmetry", 1.01 * r3.metrics.symmetry)])
r5 = opt.optimize_layout(edge_length_minimization=True, apply_edge_weight=True, fix_x_vars=True, streamline=True, hybrid_constraints=[("edge_symmetry", 1.03 * r3.metrics.symmetry), ("crossing_angle", 1.1 * r4.metrics.angle)])
```
