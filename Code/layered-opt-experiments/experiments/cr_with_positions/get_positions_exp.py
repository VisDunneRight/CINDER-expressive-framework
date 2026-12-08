import sys
import csv
import os
sys.path.insert(0, os.path.abspath("/projects/visdunneright/local_opt/layered-crossing-minimization/src"))
import random
import pickle
from layered_optimization.read_data import read
from layered_optimization.optimization import LayeredOptimizer
import pandas as pd

"""
Author: Connor Wilson
Description: Reruns the crossing minimization experiment, storing the calculated crossing-minimal node positions
"""

CR_OPT_RESULTS = "../cinder_aesthetic_metrics/results/0_results.csv"
COMBO_MAP = ["CR"]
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


def get_cr_incomplete_list():
    df = pd.read_csv(CR_OPT_RESULTS)
    df = df[df["Status"] != 2]
    grnames = df["Data"].to_list()
    objvals = df["ObjVal"].to_list()
    cr_map = {grnames[i_v]: objvals[i_v] for i_v in range(len(grnames))}
    return cr_map


def run_func(data_path, skip_graph_timed_out=False, prev_cr=-1):
    if skip_graph_timed_out:
        gr = read(data_path)
        bnds = sum(abs(e.n1.y - e.n2.y) for e in gr.edges)
        return sum(1 for nd in gr.nodes if not nd.is_anchor_node), sum(1 for ed in gr.edges if not ed.n1.is_anchor_node), gr.n_nodes, len(gr.edges), prev_cr, round(prev_cr), 600.1, 9, []

    opt = LayeredOptimizer(data_path)
    tlimit = TLIMIT
    res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True)
    gcr = opt.g.num_edge_crossings()
    return sum(1 for nd in opt.g.nodes if not nd.is_anchor_node), sum(1 for ed in opt.g.edges if not ed.n1.is_anchor_node), opt.g.n_nodes, len(opt.g.edges), res.objval, gcr, res.runtime, res.status, [nd.y for nd in opt.g]


if __name__ == "__main__":
    fls_per_bucket = {n: 200 for n in range(10, 241, 5)}
    fls_per_bucket[245] = 198
    prefix = '../../../layered-crossing-minimization/datasets/'
    csv_header = ['Index', 'Data', 'Nodes', 'Edges', 'TotalNodes', 'TotalEdges', 'ObjVal', 'Crossings', 'Runtime', 'Status', 'Positions']
    with open("../cinder_aesthetic_metrics/.extras/data.bin", 'rb') as fdb:
        fl_and_tnodes = pickle.load(fdb)
    files = [v[0] for v in fl_and_tnodes]
    tnodes = [v[1] for v in fl_and_tnodes]
    incomplete_list = get_cr_incomplete_list()

    csvpath = './results/results.csv'
    idx = get_start_position(csvpath, csv_header)
    ct = 1
    start_pos = get_start_position(csvpath, csv_header)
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
            print(len(files) if idx % len(files) == 0 else idx % len(files), '/', len(files))
            print(prefix + file)
            if file in incomplete_list:
                out = run_func(data_path=prefix + file, skip_graph_timed_out=True, prev_cr=incomplete_list[file])
            else:    
                out = run_func(data_path=prefix + file)
            insert_one(csvpath, [idx, file] + list(out))
            idx += 1
        ct += 1
        last_nnds = nnds


