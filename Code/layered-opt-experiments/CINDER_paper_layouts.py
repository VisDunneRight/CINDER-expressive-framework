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
Layouts for figures in the CINDER paper, TVCG 26 submission.
"""


def paper_layouts_fig_2():
    """ ANGLE """
    gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon19nodi/grafo1666.19")
    opt = optimization.LayeredOptimizer(gr)
    improved_sifting(gr)
    opt.optimize_layout(crossing_angle=True, edge_length_minimization=True, fix_x_vars=True, gamma_edgelength=0.1, m_val=15, streamline=True, anchor_proximity=0.6)
    vis.draw_graph(opt.g, "PaperLayouts/ang", label_nodes=False, straighten_edges=True, node_x_distance=150)

    """ FAIR CR """
    gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon20nodi/grafo244.20")
    # gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon25nodi/grafo1341.25")
    opt = optimization.LayeredOptimizer(gr)
    fvg = [1, 3, 9, 7, 17, 2, 4, 16, 10, 6, 13]
    fvs = {nid: 1 if nid in fvg else 0 for nid in gr.node_ids}
    gr.add_fairness_values(fvs)
    gr.add_groups([[nid for nid, v in fvs.items() if v == 1]])
    opt.optimize_layout(fairness_constraints=True, fairness_metric="crossings", crossing_minimization=True, gamma_fair=5, grouping_constraints=True)
    opt.optimize_layout(edge_length_minimization=True, fix_x_vars=True, grouping_constraints=True, y_based_group_constraints=True, streamline=True, anchor_proximity=0.6)
    my = min(nd.y for nd in gr.nodes)
    gr[6].y = 1 + my
    gr[10].y = 1 + my
    gr[16].y = 1 + my
    gr[3].y = 0 + my
    gr[2].y = 0 + my
    gr[4].y = 1 + my
    gr[1].y = 2 + my
    for nd in gr.nodes:
        if nd.id not in fvg:
            nd.y -= 1
    vis.draw_graph(opt.g, "PaperLayouts/faircr", label_nodes=False, dot_group_anchors=True)

    """ FAIR BEND """
    gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon25nodi/grafo2060.25")
    opt = optimization.LayeredOptimizer(gr)
    fvg = list(range(1, len(gr.nodes) + 2, 2))
    fvs = {nid: 1 if nid in fvg else 0 for nid in gr.node_ids}
    gr.add_fairness_values(fvs)
    gr.add_groups([[nid for nid, v in fvs.items() if v == 1]])
    opt.optimize_layout(crossing_minimization=True, grouping_constraints=False, fairness_constraints=True, fairness_metric="edge_length", gamma_fair=8)
    opt.optimize_layout(edge_length_minimization=True, fix_x_vars=True, fairness_constraints=True, fairness_metric="edge_length", gamma_fair=8, streamline=True, anchor_proximity=0.6)
    vis.draw_graph(opt.g, "PaperLayouts/fairbr", label_nodes=False, dot_group_anchors=True)

    """ HORIZONTAL SYM """
    gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon22nodi/grafo1546.22")
    opt = optimization.LayeredOptimizer(gr)
    opt.optimize_layout(crossing_minimization=True, horizontal_edge_symmetry=True, streamline=True, anchor_proximity=0.6, gamma_crossings=0.5, m_val=14)
    opt.optimize_layout(edge_length_minimization=True, horizontal_edge_symmetry=True, fix_x_vars=True, anchor_proximity=0.6, gamma_edgelength=0.01, m_val=14)
    gr[22].y -= 1
    gr[19].y += 1
    vis.draw_graph(opt.g, "PaperLayouts/hsym", label_nodes=False)

    """ VERTICAL SYM """
    # gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon22nodi/grafo1546.22")
    # gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon18nodi/grafo2723.18")
    gr = read_data.read("../layered-crossing-minimization/datasets/random_graphs/uniform_layered/n20/graph22.lgbin")
    opt = optimization.LayeredOptimizer(gr)
    opt.optimize_layout(crossing_minimization=True, vertical_edge_symmetry=True, vertical_symmetry_axis=2.5, streamline=True, anchor_proximity=0.6, gamma_crossings=0.5, m_val=8, symmetry_tolerance=0)
    opt.optimize_layout(edge_length_minimization=True, vertical_edge_symmetry=True, vertical_symmetry_axis=2.5, fix_c_vars=True, streamline=True, anchor_proximity=0.6, gamma_edgelength=0.01, m_val=8, symmetry_tolerance=0)
    vis.draw_graph(opt.g, "PaperLayouts/vsym", label_nodes=False, dot_anchors=False, node_color=(48, 63, 64), edge_line_width=7, edge_color=(164, 185, 182), node_radius=20)

    """ ROTATION SYM """
    # gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon22nodi/grafo1546.22")
    # gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon18nodi/grafo2723.18")
    gr = read_data.read("../layered-crossing-minimization/datasets/random_graphs/uniform_layered/n20/graph79.lgbin")
    opt = optimization.LayeredOptimizer(gr)
    opt.optimize_layout(crossing_minimization=True, rotation_edge_symmetry=True, vertical_symmetry_axis=2.5, streamline=True, anchor_proximity=0.6, gamma_crossings=0.5, m_val=8, symmetry_tolerance=0)
    opt.optimize_layout(edge_length_minimization=True, rotation_edge_symmetry=True, vertical_symmetry_axis=2.5, fix_c_vars=True, streamline=True, anchor_proximity=0.6, gamma_edgelength=0.01, m_val=8, symmetry_tolerance=0)
    vis.draw_graph(opt.g, "PaperLayouts/rsym", label_nodes=False, dot_anchors=False, node_color=(48, 63, 64), edge_line_width=7, edge_color=(164, 185, 182), node_radius=20)

    """ MINMAX """
    gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon18nodi/grafo2723.18")
    opt = optimization.LayeredOptimizer(gr)
    opt.optimize_layout(min_max_crossings=True)
    opt.optimize_layout(edge_length_minimization=True, fix_x_vars=True, streamline=True, anchor_proximity=0.6)
    gr[29].y += 0.3
    vis.draw_graph(opt.g, "PaperLayouts/minmax", label_nodes=False)

    """ PLANARIZATION """
    gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon18nodi/grafo2723.18")
    opt = optimization.LayeredOptimizer(gr)
    opt.optimize_layout(planarization=True)
    opt.optimize_layout(edge_length_minimization=True, fix_x_vars=True, streamline=True, anchor_proximity=0.6)
    gr[29].y += 0.3
    vis.draw_graph(opt.g, "PaperLayouts/planar", label_nodes=False, label_anchors=False)

    """ BENDMIN """
    # gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon15nodi/grafo879.15")
    gr = read_data.read("../layered-crossing-minimization/datasets/Rome-Lib/graficon13nodi/grafo1909.13")
    opt = optimization.LayeredOptimizer(gr)
    opt.optimize_layout(crossing_minimization=True)
    opt.assign_x_given_y()
    opt.optimize_layout(bend_minimization=True, fix_x_vars=True, streamline=True, anchor_proximity=0.7, m_val=6)
    opt.optimize_layout(edge_length_minimization=True, fix_edge_bends=True, fix_x_vars=True, streamline=True, anchor_proximity=0.7, m_val=6)
    gr[9].y -= 0.4
    gr[8].layer += 1
    gr[24].layer -=1
    e1 = gr.get_edge(8, 24)
    e1.n1, e1.n2 = gr[24], gr[8]
    gr.edge_ids[(24, 8)] = e1
    del gr.edge_ids[(8, 24)]
    e2 = gr.get_edge(0, 8)
    e2.n2 = gr[24]
    gr.edge_ids[(0, 24)] = e2
    del gr.edge_ids[(0, 8)]
    e3 = gr.get_edge(24, 25)
    e3.n1 = gr[8]
    gr.edge_ids[(8, 25)] = e3
    del gr.edge_ids[(24, 25)]
    gr[21].y, gr[22].y, gr[23].y, gr[12].y = gr[0].y, gr[0].y, gr[0].y, gr[0].y
    gr[25].y, gr[24].y = (gr[0].y + gr[8].y) / 2, (gr[0].y + gr[8].y) / 2
    vis.draw_graph(opt.g, "PaperLayouts/bendmin", label_nodes=False, label_anchors=False, dot_anchors=False, ignore_colinear_anchors=True, straighten_edges=True, node_color=(48, 63, 64), edge_line_width=7, edge_color=(164, 185, 182), node_radius=20)


def create_teaser(input_graph):
    gr = read_data.read(input_graph)
    opt = optimization.LayeredOptimizer(gr)
    r1 = opt.optimize_layout(crossing_minimization=True, planarization=True, gamma_crossings=1, cutoff_time=CASE_STUDY_TLIMIT)
    r2 = opt.optimize_layout(edge_length_minimization=True, start_xy_vars=True, hybrid_constraints=[("crossings", r1.metrics.crossings), ("planarization", r1.metrics.planar)], cutoff_time=CASE_STUDY_TLIMIT)
    r3 = opt.optimize_layout(horizontal_edge_symmetry=True, fix_x_vars=True, streamline=True, anchor_proximity=0.5, cutoff_time=CASE_STUDY_TLIMIT)
    r4 = opt.optimize_layout(crossing_angle=True, ca_use_tangent=True, fix_x_vars=True, streamline=True, anchor_proximity=0.5, hybrid_constraints=[("horizontal_edge_symmetry", 1.01 * r3.metrics.horizontal_edge_symmetry)], cutoff_time=CASE_STUDY_TLIMIT)
    r5 = opt.optimize_layout(edge_length_minimization=True, ca_use_tangent=True, fix_x_vars=True, streamline=True, anchor_proximity=0.5, hybrid_constraints=[("horizontal_edge_symmetry", 1.03 * r3.metrics.horizontal_edge_symmetry), ("crossing_angle", 1.1 * metrics.crossing_angle(gr))], cutoff_time=CASE_STUDY_TLIMIT)
    vis.draw_graph(gr, f"PaperLayouts/teaser", label_nodes=False, label_anchors=False, dot_anchors=False, ignore_colinear_anchors=True, straighten_edges=True, node_color=(48, 63, 64), edge_line_width=7, edge_color=(164, 185, 182), node_radius=20)


if __name__ == '__main__':
    paper_layouts_fig_2()
    create_teaser("../layered-crossing-minimization/datasets/Rome-Lib/graficon35nodi/grafo11415.35")

