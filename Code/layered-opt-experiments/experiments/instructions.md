# How to Create Experiment Files

1. Generate dataset using layered_optimization.random_graph_generation or [NetworkX](https://networkx.org/documentation/stable/reference/generated/networkx.generators.random_graphs.gnm_random_graph.html) or download an external dataset ([KONECT](konect.cc), [GraphGT](https://graphgt.github.io/index.html), [VisDunneRight benchmark](https://visdunneright.github.io/gd_benchmark_sets/about.html)).
	1.1. Make sure that they are readable by layered_optimization.read_data.read()
2. Collect list of files for experiment and number of nodes. Use experiments/get_all_files.py.
3. Write a run_func method. See experiments/cinder_aesthetic_metrics/exp.py for example.
4. Run generate_benchmark. (or just copy and paste exp.py, probably easier for most cases)
