import sys, os
import csv
from layered_optimization.optimization import LayeredOptimizer
from layered_optimization import read_data

"""
Author: Connor Wilson
Description: Code for the main experiment of CINDER, VIS 25 submission.
Reruns symmetry experiments.
"""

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


def calculate_cutoff(csv_file, num_nodes, files_per_bucket):
    with open(csv_file, 'r') as fd:
        rdr = csv.reader(fd)
        first_line = next(rdr)
        fl_idx, st_idx = 1, first_line.index("Status")
        nfls = 0
        n_cutoff = 0
        for ln in rdr:
            if int(ln[fl_idx].split('_')[1]) == num_nodes:
                nfls += 1
                if int(ln[st_idx]) != 2:
                    n_cutoff += 1
        if nfls != files_per_bucket:
            raise Exception(f"Wrong num files in bucket {num_nodes}, {files_per_bucket} != {nfls}")
    return n_cutoff / nfls


def calculate_cutoff_rome(csv_file, num_nodes_b, files_in_bucket):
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


def run_func(combo_idx, cut_plane, data_path, drawing_filepath=None, add_streamline=False, time_limit=600):
    opt = LayeredOptimizer(data_path)
    tlimit = time_limit
    combo_map = ["SymN", "SymNE", "CR+SymN", "CR+SymNE"]
    combo_choice = combo_map[combo_idx]
    if combo_choice == "SymN":  # ID=5
        res = opt.optimize_layout(cutoff_time=tlimit, symmetry_maximization=True, symmetry_maximization_edges=False, streamline=add_streamline, symmetry_cutting_plane_constraints=cut_plane)
    elif combo_choice == "SymNE":  # ID=6
        res = opt.optimize_layout(cutoff_time=tlimit, symmetry_maximization=True, symmetry_maximization_edges=True, streamline=add_streamline, symmetry_cutting_plane_constraints=cut_plane)
    elif combo_choice == "CR+SymN":  # ID=14
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, symmetry_maximization=True,
                                  symmetry_maximization_edges=False, streamline=add_streamline, symmetry_cutting_plane_constraints=cut_plane)
    elif combo_choice == "CR+SymNE":  # ID=15
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, symmetry_maximization=True,
                                  symmetry_maximization_edges=True, streamline=add_streamline, symmetry_cutting_plane_constraints=cut_plane)

    if drawing_filepath is not None:
        if combo_idx in [3, 4, 12, 13, 21, 25]:
            opt.g.add_groups([[nid for nid, v in enumerate(fair_vals) if v == 1]])
        if res.status == 2:
            draw_graph(opt.g, drawing_filepath, straighten_edges=True if combo_idx in [2, 11, 20, 24] else False, label_nodes=False, as_png=True)

    gcr = opt.g.num_edge_crossings()
    bnds = sum(abs(e.n1.y - e.n2.y) for e in opt.g.edges)
    return sum(1 for nd in opt.g.nodes if not nd.is_anchor_node), sum(1 for ed in opt.g.edges if not ed.n1.is_anchor_node), opt.g.n_nodes, len(opt.g.edges), res.objval, gcr, bnds, res.runtime, res.status


if __name__ == '__main__':
    files = list(os.listdir("../layered-crossing-minimization/Rome-Lib/graficon20nodi"))
    prefix = '../layered-crossing-minimization/Rome-Lib/graficon20nodi/'
    tnodes = []
    for fl in files:
        gr = read_data.read(prefix + fl)
        tnodes.append(gr.n_nodes)
    conditions = ['combo_idx', 'cut_plane']
    csv_header = ['Index', 'Data'] + conditions + ['Nodes', 'Edges', 'TotalNodes', 'TotalEdges', 'ObjVal', 'Crossings', 'EdgeLength', 'Runtime', 'Status']

    if len(sys.argv) != 2:
        for combo_idx_iter in range(2):
            for do_cut_plane in range(2):
                cut_plane = bool(do_cut_plane)
                out_vars = [combo_idx_iter, cut_plane]
                csvpath = './results/quick_sym_exp/' + '_'.join(str(x) for x in out_vars) + '_results.csv'
                idx = get_start_position(csvpath, csv_header)
                ct = 1
                cur_conds = [combo_idx_iter, cut_plane]
                print('Combination', ' + '.join([str(cond) for cond in cur_conds]))
                last_nnds = 10
                for i, file in enumerate(files):
                    nnds = tnodes[i] // 5 * 5
                    if last_nnds != nnds:  # calculate if cutoff
                        cratio = 0
                        if cratio > 0.25:
                            print(f"Cut off at bucket N={last_nnds}, completed {100 - cratio * 100}% of graphs.")
                            break
                        else:
                            print(f"Bucket N={last_nnds} completed {100 - cratio * 100}% of graphs.")
                    if idx == ct:
                        print(len(files) if idx % len(files) == 0 else idx % len(files), '/', len(files))
                        print(prefix + file)
                        out = run_func(combo_idx=combo_idx_iter, cut_plane=cut_plane, data_path=prefix + file)
                        insert_one(csvpath, [idx, file] + cur_conds + list(out))
                        idx += 1
                    ct += 1
                    last_nnds = nnds

