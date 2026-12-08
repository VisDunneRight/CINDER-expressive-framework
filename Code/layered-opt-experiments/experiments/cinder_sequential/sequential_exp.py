import sys
import csv
import os
sys.path.insert(0, os.path.abspath("/projects/visdunneright/local_opt/layered-crossing-minimization/src"))
import random
import pickle
from layered_optimization.optimization import LayeredOptimizer
from layered_optimization.heuristics import improved_sifting
import pandas as pd
from ast import literal_eval

"""
Author: Connor Wilson
Description: Code for CINDER, Sequential Evaluation.
Evaluates pairs of metrics, fixing the variables of the first model and then optimizing the second.
"""

CR_OPT_RESULTS_W_POSITIONS = "../cr_with_positions/results/results.csv"
COMBO_MAP = [
    "CR+Bend", "CR+Angle", "CR+SymN", "CR+SymH", "CR+SymV", "CR+SymR", "CR+BendFair", "CR+BendMin",  # 0-7
    "Planar+CR", "MinMax+CR", "SymN+CR", "SymH+CR", "SymV+CR", "SymR+CR", "BendMin+CR",  # 8-14
    "Angle+Bend (fixed x)", "BendMin+Bend (fixed x)", "SymN+Bend (fixed x)", "SymH+Bend (fixed x)", "SymV+Bend (fixed x)", "SymR+Bend (fixed x)",  # 15-20
    "CR+Planar", "CR+MinMax", #21-22
]
TLIMIT = 600


def get_start_position(csv_filepath, header):
    if os.path.exists(csv_filepath):
        with open(csv_filepath, 'r') as fd:
            for line in fd:
                pass
            last_line = line
            if last_line.split(',')[0] != "Index":
                return int(last_line.split(',')[0]) + 1
            else:
                return 1
    else:
        insert_one(csv_filepath, header)
        return 1


def insert_one(filename, entry):
    with open(filename, 'a', newline='') as f:
        wrt = csv.writer(f)
        wrt.writerow(entry)


def calculate_cutoff(csv_file, num_nodes_b, files_in_bucket):
    with open(csv_file, 'r') as fd:
        rdr = csv.reader(fd)
        first_line = next(rdr)
        tnodes_idx, st_idx = first_line.index("TotalNodes"), first_line.index("Status")
        nfls = 0
        n_cutoff = 0
        for ln in rdr:
            if int(ln[tnodes_idx]) // 5 * 5 == num_nodes_b:
                nfls += 1
                if int(ln[st_idx]) != 2:
                    n_cutoff += 1
        if nfls != files_in_bucket:
            raise Exception(f"Wrong num files in bucket {num_nodes_b}, {files_in_bucket} != {nfls}")
    return n_cutoff / nfls


def fill_metric_kv(ret_obj, kv_to_fill):
    if ret_obj.crossings != -1:
        kv_to_fill["cr"] = ret_obj.crossings
    if ret_obj.length != -1:
        kv_to_fill["len"] = ret_obj.length
    if ret_obj.angle != -1:
        kv_to_fill["ang"] = ret_obj.angle
    if ret_obj.horizontal_node_symmetry != -1:
        kv_to_fill["nsym"] = ret_obj.horizontal_node_symmetry
    if ret_obj.horizontal_edge_symmetry != -1:
        kv_to_fill["esym"] = ret_obj.horizontal_edge_symmetry
    if ret_obj.vertical_edge_symmetry != -1:
        kv_to_fill["esym"] = ret_obj.vertical_edge_symmetry
    if ret_obj.rotation_edge_symmetry != -1:
        kv_to_fill["esym"] = ret_obj.rotation_edge_symmetry
    if ret_obj.fairness != -1:
        kv_to_fill["fair"] = ret_obj.fairness
    if ret_obj.minmax != -1:
        kv_to_fill["mmax"] = ret_obj.minmax
    if ret_obj.planar != -1:
        kv_to_fill["pln"] = ret_obj.planar
    if ret_obj.bend != -1:
        kv_to_fill["bend"] = ret_obj.bend
    if ret_obj.actual_symmetries != -1:
        kv_to_fill["asym"] = ret_obj.actual_symmetries


def get_cr_positions_previous():
    df = pd.read_csv(CR_OPT_RESULTS_W_POSITIONS)
    grnames = df["Data"].to_list()
    objvals = df["ObjVal"].to_list()
    runtimes = df["Runtime"].to_list()
    positions = df["Positions"].to_list()
    positions = [literal_eval(v) for v in positions]
    return grnames, objvals, runtimes, positions


def run_func(combo_idx, data_path, graph_timed_out=False, prev_cr=-1, prev_runtime=-1, prev_pos=None):
    opt = LayeredOptimizer(data_path)
    tlimit = TLIMIT
    combo_choice = COMBO_MAP[combo_idx]
    status = -1
    mtrv = {v: -1 for v in ["cr", "len", "ang", "nsym", "esym", "fair", "mmax", "pln", "bend", "asym"]}
    runtime = 0 if prev_runtime == -1 else prev_runtime
    objval = 0

    if graph_timed_out and combo_idx in list(range(8)) + [21, 22]:
        bnds = sum(abs(e.n1.y - e.n2.y) for e in opt.g.edges)
        return sum(1 for nd in opt.g.nodes if not nd.is_anchor_node), sum(1 for ed in opt.g.edges if not ed.n1.is_anchor_node), opt.g.n_nodes, len(opt.g.edges), prev_cr, round(prev_cr), bnds, -1, -1, -1, -1, -1, -1, -1, -1, 600.1, 9

    if combo_choice == "CR+Bend":
        for idx, yv in enumerate(prev_pos):
           opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), edge_length_minimization=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+Angle":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), crossing_angle=True, ca_use_tangent=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+BendFair":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        while 0 not in fair_vals or 1 not in fair_vals:
            fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        fair_nds = [[v for v in opt.g.node_ids if fair_vals[v] == 0], [v for v in opt.g.node_ids if fair_vals[v] == 1]]
        opt.g.add_fairness_values(fair_nds)
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), fairness_constraints=True, fairness_metric="edge_length", fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+BendMin":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), bend_minimization=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+SymN":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), horizontal_node_symmetry=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+SymH":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), horizontal_edge_symmetry=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+SymV":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), vertical_edge_symmetry=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+SymR":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), rotation_edge_symmetry=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+Planar":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), planarization=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "CR+MinMax":
        for idx, yv in enumerate(prev_pos):
            opt.g[idx].y = yv
        res = opt.optimize_layout(cutoff_time=max(tlimit-prev_runtime, 0.1), min_max_crossings=True, fix_c_vars=True, start_xy_vars=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = prev_cr + res.objval
    elif combo_choice == "Planar+CR":
        res0 = opt.optimize_layout(cutoff_time=tlimit, planarization=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), crossing_minimization=True, fix_planarization=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "MinMax+CR":
        res0 = opt.optimize_layout(cutoff_time=tlimit, min_max_crossings=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), crossing_minimization=True, fix_min_max_crossings=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "BendMin+CR":
        res0 = opt.optimize_layout(cutoff_time=tlimit, bend_minimization=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), crossing_minimization=True, fix_edge_bends=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymN+CR":
        res0 = opt.optimize_layout(cutoff_time=tlimit, horizontal_node_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), crossing_minimization=True, fix_horizontal_node_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymH+CR":
        res0 = opt.optimize_layout(cutoff_time=tlimit, horizontal_edge_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), crossing_minimization=True, fix_horizontal_edge_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymV+CR":
        res0 = opt.optimize_layout(cutoff_time=tlimit, vertical_edge_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), crossing_minimization=True, fix_vertical_edge_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymR+CR":
        res0 = opt.optimize_layout(cutoff_time=tlimit, rotation_edge_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), crossing_minimization=True, fix_rotation_edge_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "Angle+Bend (fixed x)":
        improved_sifting(opt.g)
        res0 = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, crossing_angle=True, ca_use_tangent=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), fix_x_vars=True, edge_length_minimization=True, ca_use_tangent=True, fix_crossing_angle=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "BendMin+Bend (fixed x)":
        improved_sifting(opt.g)
        res0 = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, bend_minimization=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), fix_x_vars=True, edge_length_minimization=True, fix_edge_bends=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymN+Bend (fixed x)":
        improved_sifting(opt.g)
        res0 = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, horizontal_node_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), fix_x_vars=True, edge_length_minimization=True, fix_horizontal_node_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymH+Bend (fixed x)":
        improved_sifting(opt.g)
        res0 = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, horizontal_edge_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), fix_x_vars=True, edge_length_minimization=True, fix_horizontal_edge_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymV+Bend (fixed x)":
        improved_sifting(opt.g)
        res0 = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, vertical_edge_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), fix_x_vars=True, edge_length_minimization=True, fix_vertical_edge_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval
    elif combo_choice == "SymR+Bend (fixed x)":
        improved_sifting(opt.g)
        res0 = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, rotation_edge_symmetry=True)
        fill_metric_kv(res0.metrics, mtrv)
        runtime += res0.runtime
        res = opt.optimize_layout(cutoff_time=max(tlimit-res0.runtime, 0.1), fix_x_vars=True, edge_length_minimization=True, fix_rotation_edge_symmetry=True)
        fill_metric_kv(res.metrics, mtrv)
        runtime += res.runtime
        objval = res0.objval + res.objval

    gcr = opt.g.num_edge_crossings()
    bnds = sum(abs(e.n1.y - e.n2.y) for e in opt.g.edges)
    return sum(1 for nd in opt.g.nodes if not nd.is_anchor_node), sum(1 for ed in opt.g.edges if not ed.n1.is_anchor_node), opt.g.n_nodes, len(opt.g.edges), objval, gcr, bnds, mtrv["ang"], mtrv["nsym"], mtrv["esym"], mtrv["fair"], mtrv["mmax"], mtrv["pln"], mtrv["bend"], mtrv["asym"], runtime, res.status


if __name__ == '__main__':
    fls_per_bucket = {n: 200 for n in range(10, 241, 5)}
    fls_per_bucket[245] = 198
    prefix = '../../../layered-crossing-minimization/datasets/'
    conditions = ['combo_idx']
    csv_header = ['Index', 'Data'] + conditions + ['Nodes', 'Edges', 'TotalNodes', 'TotalEdges', 'ObjVal', 'Crossings', 'EdgeLength', 'Angle', 'NodeSymmetry', 'EdgeSymmetry', 'Fairness', 'MinMax', 'Planar', 'Bends', 'ActualSymmetries', 'Runtime', 'Status']
    condition_map = {
        'combo_idx': list(range(len(COMBO_MAP)))
    }
    with open("../cinder_aesthetic_metrics/.extras/data.bin", 'rb') as fdb:
        fl_and_tnodes = pickle.load(fdb)
    files = [v[0] for v in fl_and_tnodes]
    tnodes = [v[1] for v in fl_and_tnodes]
    crfiles, objs, rtimes, pos = get_cr_positions_previous()

    pid = int(sys.argv[1])
    combo_idx_val = condition_map['combo_idx'][pid]
    out_vars = [combo_idx_val]
    csvpath = './results/' + '_'.join(str(x) for x in out_vars) + '_results.csv'
    idx = get_start_position(csvpath, csv_header)
    ct = 1
    start_pos = get_start_position(csvpath, csv_header)
    cur_conds = [combo_idx_val]
    print('Combination', ' + '.join([str(cond) for cond in cur_conds]), COMBO_MAP[combo_idx_val])
    last_nnds = 10
    for i, file in enumerate(files):
        nnds = tnodes[i] // 5 * 5
        if last_nnds != nnds:  # calculate if cutoff
            cratio = calculate_cutoff(csvpath, last_nnds, fls_per_bucket[last_nnds])
            if cratio > 0.25:
                print(f"Cut off at bucket N={last_nnds}, completed {100 - cratio * 100}% of graphs.")
                break
            else:
                print(f"Bucket N={last_nnds} completed {100 - cratio * 100}% of graphs.")
        if idx == ct:
            print(file, '', len(files) if idx % len(files) == 0 else idx % len(files), '/', len(files))
            if i < len(objs):
                if combo_idx_val in list(range(8)) + [21, 22]:
                    print(f"Previous layout with {objs[i]} crossings took {rtimes[i]}s to calculate. Loading positions: {pos[i]}")
                out = run_func(combo_idx=combo_idx_val, data_path=prefix + file, graph_timed_out=rtimes[i] > 600, prev_cr=round(objs[i]), prev_runtime=rtimes[i], prev_pos=pos[i])
            else:
                out = run_func(combo_idx=combo_idx_val, data_path=prefix + file)
            insert_one(csvpath, [idx, file] + [combo_idx_val] + list(out))
            idx += 1
        ct += 1
        last_nnds = nnds
