import csv
import pickle
import random
import os
import math
import time
from pathlib import Path
from layered_optimization import optimization, read_data, vis, read_data, metrics
from layered_optimization.heuristics import improved_sifting, barycenter, weighted_median
from layered_optimization.metrics import get_all_metrics, normalized_average_metric_score, normalized_metric_scores
from CINDER_design_constraint_exp import add_groups


"""
CINDER case study/model comparison study, TVCG 26 submission.
"""

CASE_STUDY_TLIMIT = 1000


def sample_case_study_graphs(n_to_sample=20):
    graphs = []
    selected = []
    with open("experiments/cr_with_positions/results/results.csv", 'r') as fd:
        rdr = csv.reader(fd)
        next(rdr)
        for ln in rdr:
            if 20 <= int(ln[4]) < 70:
                graphs.append(ln[1])
    # for _ in range(n_to_sample):
    #     bin = random.choice([20, 25, 30, 35, 40, 45, 50, 55])
    #     chosen = random.choice([grp for grp in graphs if grp[1] // 5 * 5 == bin])
    #     selected.append(chosen[0])
    selected = random.choices(graphs, k=n_to_sample)
    return selected


def read_runtime_data(modelname, graph):
    lines = []
    with open(f"Images/CaseStudyLayouts/rstorage/{modelname}.csv", 'r') as fd:
        lines = fd.readlines()
    for ln in lines:
        if graph in ln:
            return float(ln.split(',')[3])
    return -1


def write_runtime_data(modelname, graph, tnodes, runtime):
    lines = []
    if Path(f"Images/CaseStudyLayouts/rstorage/{modelname}.csv").exists():
        with open(f"Images/CaseStudyLayouts/rstorage/{modelname}.csv", 'r') as fd:
            lines = fd.readlines()
    for i, s in enumerate(lines):
        if graph in s:
            lines.pop(i)
            break
    lines.append(f"{modelname},{tnodes},{graph},{runtime}\n")
    lines.sort()
    with open(f"Images/CaseStudyLayouts/rstorage/{modelname}.csv", 'w') as fd:
        for ln in lines:
            fd.write(ln)

def run_weighted_median(prefix, input_graph, index):
    gr = read_data.read(prefix + input_graph)
    t1 = time.time()
    weighted_median(gr)
    t1 = time.time() - t1
    gr.add_gansner_edge_weights()
    opt = optimization.LayeredOptimizer(gr)
    r2 = opt.optimize_layout(fix_x_vars=True, edge_length_minimization=True, apply_edge_weight=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    vis.draw_graph(gr, f"CaseStudyLayouts/{index}_wm", label_nodes=False)
    gr.write_out(f"Images/CaseStudyLayouts/gstorage/{index}_wm.lgbin")
    write_runtime_data("wm", input_graph, gr.n_nodes, t1 + r2.runtime)
    return get_all_metrics(gr), t1 + r2.runtime


def run_stratisfimal_layout(prefix, input_graph, index):
    gr = read_data.read(prefix + input_graph)
    opt = optimization.LayeredOptimizer(gr)
    r1 = opt.optimize_layout(crossing_minimization=True, edge_length_minimization=True, gamma_crossings=1, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    vis.draw_graph(gr, f"CaseStudyLayouts/{index}_strat", label_nodes=False)
    gr.write_out(f"Images/CaseStudyLayouts/gstorage/{index}_strat.lgbin")
    write_runtime_data("strat", input_graph, gr.n_nodes, r1.runtime)
    return get_all_metrics(gr), r1.runtime


def run_cinder1_olefaithful(prefix, input_graph, index):
    gr = read_data.read(prefix + input_graph)
    opt = optimization.LayeredOptimizer(gr)
    r1 = opt.optimize_layout(crossing_minimization=True, planarization=True, gamma_crossings=1, cutoff_time=CASE_STUDY_TLIMIT)
    r2 = opt.optimize_layout(edge_length_minimization=True, start_xy_vars=True, hybrid_constraints=[("crossings", r1.metrics.crossings), ("planarization", r1.metrics.planar)], cutoff_time=CASE_STUDY_TLIMIT)
    r3 = opt.optimize_layout(horizontal_edge_symmetry=True, fix_x_vars=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    r4 = opt.optimize_layout(crossing_angle=True, ca_use_tangent=True, fix_x_vars=True, streamline=True, anchor_proximity=0.5, hybrid_constraints=[("horizontal_edge_symmetry", 1.01 * r3.metrics.horizontal_edge_symmetry)], cutoff_time=CASE_STUDY_TLIMIT)
    r5 = opt.optimize_layout(edge_length_minimization=True, ca_use_tangent=True, fix_x_vars=True, streamline=True, anchor_proximity=0.5, hybrid_constraints=[("horizontal_edge_symmetry", 1.03 * r3.metrics.horizontal_edge_symmetry), ("crossing_angle", 1.1 * metrics.crossing_angle(gr))], cutoff_time=CASE_STUDY_TLIMIT)
    # gr.write_out("ourcasestudygrfinal.lgbin")
    # vis.draw_graph(gr, f"CaseStudyLayouts/{i}_cinder1", label_nodes=False, label_anchors=False, less_curvy_edges=[(26, 14), (2, 1), (14, 19), (30, 29), (22, 18), (9, 8), (23, 20), (28, 10), (47, 34)])
    vis.draw_graph(gr, f"CaseStudyLayouts/{index}_cinder1", label_nodes=False, label_anchors=False)
    gr.write_out(f"Images/CaseStudyLayouts/gstorage/{index}_cinder1.lgbin")
    write_runtime_data("cinder1", input_graph, gr.n_nodes, r1.runtime + r2.runtime + r3.runtime + r4.runtime + r5.runtime)
    return get_all_metrics(gr), r1.runtime + r2.runtime + r3.runtime + r4.runtime + r5.runtime


def run_cinder2_hypersequence(prefix, input_graph, index):
    gr = read_data.read(prefix + input_graph)
    opt = optimization.LayeredOptimizer(gr)
    r1 = opt.optimize_layout(planarization=True)
    r2 = opt.optimize_layout(fix_planarization=True, min_max_crossings=True, cutoff_time=CASE_STUDY_TLIMIT)
    r3 = opt.optimize_layout(fix_planarization=True, fix_min_max_crossings=True, crossing_minimization=True, cutoff_time=CASE_STUDY_TLIMIT)
    r4 = opt.optimize_layout(fix_c_vars=True, bend_minimization=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    # r4 = opt.optimize_layout(fix_c_vars=True, fix_edge_bends=True, edge_length_minimization=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    r5 = opt.optimize_layout(fix_x_vars=True, fix_edge_bends=True, horizontal_edge_symmetry=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    r6 = opt.optimize_layout(fix_x_vars=True, fix_edge_bends=True, fix_horizontal_edge_symmetry=True, crossing_angle=True, ca_use_tangent=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    # r5 = opt.optimize_layout(fix_x_vars=True, fix_edge_bends=True, fix_crossing_angle=True, fix_horizontal_edge_symmetry=True, vertical_edge_symmetry=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    r7 = opt.optimize_layout(fix_x_vars=True, fix_edge_bends=True, fix_crossing_angle=True, ca_use_tangent=True, fix_horizontal_edge_symmetry=True, edge_length_minimization=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    vis.draw_graph(gr, f"CaseStudyLayouts/{index}_cinder2", label_nodes=False, label_anchors=False)
    gr.write_out(f"Images/CaseStudyLayouts/gstorage/{index}_cinder2.lgbin")
    write_runtime_data("cinder2", input_graph, gr.n_nodes, r1.runtime + r2.runtime + r3.runtime + r4.runtime + r5.runtime + r6.runtime + r7.runtime)
    return get_all_metrics(gr), r1.runtime + r2.runtime + r3.runtime + r4.runtime + r5.runtime + r6.runtime + r7.runtime


def run_cinder3_quickndirty(prefix, input_graph, index):
    gr = read_data.read(prefix + input_graph)
    opt = optimization.LayeredOptimizer(gr)
    r1 = opt.optimize_layout(crossing_minimization=True, cutoff_time=CASE_STUDY_TLIMIT)
    r2 = opt.optimize_layout(edge_length_minimization=True, bend_minimization=True, streamline=True, anchor_proximity=0.5, hybrid_constraints=[("crossings", r1.metrics.crossings)], cutoff_time=CASE_STUDY_TLIMIT)
    vis.draw_graph(gr, f"CaseStudyLayouts/{index}_cinder3", label_nodes=False)
    gr.write_out(f"Images/CaseStudyLayouts/gstorage/{index}_cinder3.lgbin")
    write_runtime_data("cinder3", input_graph, gr.n_nodes, r1.runtime + r2.runtime)
    return get_all_metrics(gr), r1.runtime + r2.runtime


def run_cinder4_stacksonstacks(prefix, input_graph, index):
    gr = read_data.read(prefix + input_graph)
    opt = optimization.LayeredOptimizer(gr)
    r1 = opt.optimize_layout(planarization=True, min_max_crossings=True, crossing_minimization=True, cutoff_time=CASE_STUDY_TLIMIT)
    r2 = opt.optimize_layout(fix_c_vars=True, edge_length_minimization=True, crossing_angle=True, ca_use_tangent=True, gamma_edgelength=0.2, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    print(r2.metrics)
    r3 = opt.optimize_layout(fix_crossing_angle=True, ca_use_tangent=True, bend_minimization=True, horizontal_edge_symmetry=True, hybrid_constraints=[("edge_length", r2.metrics.length * 1.1)], streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    print(r3.metrics)
    r4 = opt.optimize_layout(fix_x_vars=True, fix_edge_bends=True, fix_crossing_angle=True, ca_use_tangent=True, edge_length_minimization=True, hybrid_constraints=[("horizontal_edge_symmetry", r3.metrics.horizontal_edge_symmetry)], streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    print(r4.metrics)
    vis.draw_graph(gr, f"CaseStudyLayouts/{index}_cinder4", label_nodes=False, label_anchors=False)
    gr.write_out(f"Images/CaseStudyLayouts/gstorage/{index}_cinder4.lgbin")
    write_runtime_data("cinder4", input_graph, gr.n_nodes, r1.runtime + r2.runtime + r3.runtime + r4.runtime)
    return get_all_metrics(gr), r1.runtime + r2.runtime + r3.runtime + r4.runtime


def run_cinder4_stacksonstacks_testing(prefix, input_graph, index):
    gr = read_data.read(prefix + input_graph)
    opt = optimization.LayeredOptimizer(gr)
    r1 = opt.optimize_layout(planarization=True, min_max_crossings=True, crossing_minimization=True, gamma_crossings=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    r2 = opt.optimize_layout(fix_c_vars=True, edge_length_minimization=True, horizontal_edge_symmetry=True, gamma_edgelength=0.5, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    print(r2.metrics)
    r3 = opt.optimize_layout(fix_c_vars=True, ca_use_tangent=True, fix_horizontal_edge_symmetry=True, bend_minimization=True, crossing_angle=True, hybrid_constraints=[("edge_length", r2.metrics.length * 1.12)], streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    print(r3.metrics)
    r4 = opt.optimize_layout(fix_x_vars=True, fix_edge_bends=True, fix_crossing_angle=True, ca_use_tangent=True, edge_length_minimization=True, fix_horizontal_edge_symmetry=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    print(r4.metrics)
    vis.draw_graph(gr, f"CaseStudyLayouts/{index}_cinder4", label_nodes=False, label_anchors=False)
    gr.write_out(f"Images/CaseStudyLayouts/gstorage/{index}_cinder4.lgbin")
    write_runtime_data("cinder4", input_graph, gr.n_nodes, r1.runtime + r2.runtime + r3.runtime + r4.runtime)
    return get_all_metrics(gr), r1.runtime + r2.runtime + r3.runtime + r4.runtime


def eval_and_print_metrics(all_metrics, all_runtimes, modelnames=["WTMED", "STRAT", "HYPER", "QUICK", "STACK"]):
    for i, v in enumerate(all_metrics):
        print(f"Graph {i} techniques x raw metrics:")
        print(v)
        print(f"Graph {i} all techniques x metric scores:")
        print(normalized_metric_scores(v))
        print("=======")

    print()
    print("="*35, "METRICS BY GRAPH", "="*35)
    print("\n       ", "   |   ".join(modelnames))
    print("-"*80)
    n_av_m = []
    for i in range(len(all_metrics)):
        nams = normalized_average_metric_score(all_metrics[i])
        n_av_m.append(nams)
        print(f"Graph {i}:", " | ".join(str(round(nam, 7)) for nam in nams))
    print("-"*80)
    print("    AVG:", " | ".join([str(round(sum(av[i] for av in n_av_m) / len(n_av_m), 7)) for i in range(len(n_av_m[0]))]))
    print('\n')

    metricnames = ["Crossing", "  Length", "   Angle", "Symmetry", " Min-max", "  Planar", "   Bends"]
    print("="*35, "AVG METRICS", "="*35)
    print("\n       ", "   |   ".join(modelnames))
    print("-"*80)
    scpt = []  # [[[ scores for each metric ], technique ], graph ]
    for i in range(len(all_metrics)):
        scores_per_tech = normalized_metric_scores(all_metrics[i])
        scpt.append(scores_per_tech)
        # if i == 0:
        #     print(all_metrics[0])
        #     for j in range(len(modelnames)):
        #         print(f"scores for tech {j}: {scores_per_tech[j]}")
    apts = []  # [[ metric scores each technique ] metric ]
    for i in range(len(metricnames)):
        avgs_per_tech = [sum(scpt[j][tech][i] for j in range(len(scpt))) / len(scpt) for tech in range(len(modelnames))]
        apts.append(avgs_per_tech)
        print(f"{metricnames[i]}:", " | ".join(str(round(nam, 7)) for nam in avgs_per_tech))
    print("-"*80)
    print("    AVG:", " | ".join([str(round(sum(av[i] for av in apts) / len(apts), 7)) for i in range(len(apts[0])) ]))
    print('\n')

    print("="*35, "RUNTIMES", "="*35)
    print("\n       ", "   |   ".join(modelnames))
    print("-"*80)
    for i in range(len(all_runtimes)):
        print(f"Graph {i}:", " | ".join(str(round(v, 7)) for v in all_runtimes[i]))
    print("-"*80)
    print("    AVG:", " | ".join([str(round(sum(av[i] for av in all_runtimes) / len(all_runtimes), 7)) for i in range(len(all_runtimes[0]))]))


def rerun_visualization(sample_graphs):
    for i, graph in enumerate(sample_graphs):
        for tech in ["wm", "strat", "cinder2", "cinder3", "cinder4"]:
            gr = read_data.read(f"Images/CaseStudyLayouts/gstorage/{i}_{tech}.lgbin")
            vis.draw_graph(gr, f"CaseStudyLayouts/{i}_{tech}", label_nodes=False, label_anchors=False, node_color=(48, 63, 64))


def run_case_study(sample_graphs, use_stored_layouts=True, rerun=None):
    prev_fold = "Images/CaseStudyLayouts/gstorage"
    prefix = "../layered-crossing-minimization/datasets/"
    all_metrics = []
    all_runtimes = []

    for i, graph in enumerate(sample_graphs):
        metrics, runtimes = [], []
        print(f"\n\n==={graph}===\n\n")

        """ WEIGHTED MEDIAN TECH """
        if not Path(f"{prev_fold}/{i}_wm.lgbin").exists() or not use_stored_layouts or (rerun and "wm" in rerun):
            mtrv, rtime = run_weighted_median(prefix, graph, i)
        else:
            mtrv = get_all_metrics(read_data.read(f"{prev_fold}/{i}_wm.lgbin"))
            rtime = read_runtime_data("wm", graph)
        metrics.append(mtrv)
        runtimes.append(rtime)

        """ STRATISFIMAL """
        if not Path(f"{prev_fold}/{i}_strat.lgbin").exists() or not use_stored_layouts or (rerun and "strat" in rerun):
            mtrv, rtime = run_stratisfimal_layout(prefix, graph, i)
        else:
            mtrv = get_all_metrics(read_data.read(f"{prev_fold}/{i}_strat.lgbin"))
            rtime = read_runtime_data("strat", graph)
        metrics.append(mtrv)
        print("HASDHFDSHJASFHFDS", mtrv)
        runtimes.append(rtime)

        # """ CINDER MODEL 1 (from previous submission, codename olefaithful) """
        # if not Path(f"{prev_fold}/{i}_cinder1.lgbin").exists() or not use_stored_layouts or (rerun and "cinder1" in rerun):
        #     mtrv, rtime = run_cinder1_olefaithful(prefix, graph, i)
        # else:
        #     mtrv = get_all_metrics(read_data.read(f"{prev_fold}/{i}_cinder1.lgbin"))
        #     rtime = read_runtime_data("cinder1", graph)
        # metrics.append(mtrv)
        # runtimes.append(rtime)

        """ CINDER MODEL 2 (optimize&fix strategy, codename hypersequence) """
        if not Path(f"{prev_fold}/{i}_cinder2.lgbin").exists() or not use_stored_layouts or (rerun and "cinder2" in rerun):
            mtrv, rtime = run_cinder2_hypersequence(prefix, graph, i)
        else:
            mtrv = get_all_metrics(read_data.read(f"{prev_fold}/{i}_cinder2.lgbin"))
            rtime = read_runtime_data("cinder2", graph)
        metrics.append(mtrv)
        runtimes.append(rtime)

        """ CINDER MODEL 3 (recommended fast strat, codename quickndirty) """
        if not Path(f"{prev_fold}/{i}_cinder3.lgbin").exists() or not use_stored_layouts or (rerun and "cinder3" in rerun):
            mtrv, rtime = run_cinder3_quickndirty(prefix, graph, i)
        else:
            mtrv = get_all_metrics(read_data.read(f"{prev_fold}/{i}_cinder3.lgbin"))
            rtime = read_runtime_data("cinder3", graph)
        metrics.append(mtrv)
        runtimes.append(rtime)

        """ CINDER MODEL 4 (cr+minmax+planar then combos model, codename stack) """
        if not Path(f"{prev_fold}/{i}_cinder4.lgbin").exists() or not use_stored_layouts or (rerun and "cinder4" in rerun):
            mtrv, rtime = run_cinder4_stacksonstacks(prefix, graph, i)
        else:
            mtrv = get_all_metrics(read_data.read(f"{prev_fold}/{i}_cinder4.lgbin"))
            rtime = read_runtime_data("cinder4", graph)
        metrics.append(mtrv)
        runtimes.append(rtime)

        all_metrics.append(metrics)
        all_runtimes.append(runtimes)

    return all_metrics, all_runtimes


if __name__ == '__main__':
    # cs_graphs was generated by sample_case_study_graphs()
    cs_graphs = ['Rome-Lib/graficon17nodi/grafo624.17', 'Rome-Lib/graficon13nodi/grafo1839.13', 'random_graphs/uniform_layered/n15/graph78.lgbin', 'Rome-Lib/graficon23nodi/grafo451.23', 'Rome-Lib/graficon18nodi/grafo1145.18', 'Rome-Lib/graficon27nodi/grafo2779.27', 'random_graphs/uniform_layered/n20/graph229.lgbin', 'random_graphs/uniform_layered/n20/graph169.lgbin', 'Rome-Lib/graficon26nodi/grafo2606.26', 'random_graphs/uniform_layered/n20/graph240.lgbin', 'Rome-Lib/graficon21nodi/grafo2329.21', 'Rome-Lib/graficon30nodi/grafo176.30', 'random_graphs/uniform_layered/n25/graph216.lgbin', 'random_graphs/uniform_layered/n30/graph196.lgbin', 'Rome-Lib/graficon34nodi/grafo5321.34', 'random_graphs/uniform_layered/n35/graph58.lgbin', 'Rome-Lib/graficon35nodi/grafo5505.35', 'north/g.37.1.graphml', 'Rome-Lib/graficon37nodi/grafo10800.37', 'Rome-Lib/graficon43nodi/grafo5976.43']
    # graph pictured in the figure with the medals: Rome-Lib/graficon26nodi/grafo2606.26

    all_metr_by_graph, all_runtimes = run_case_study(cs_graphs, use_stored_layouts=True)
    eval_and_print_metrics(all_metr_by_graph, all_runtimes)

