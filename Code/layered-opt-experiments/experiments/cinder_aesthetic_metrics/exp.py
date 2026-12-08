import sys, os
sys.path.insert(0, os.path.abspath("/projects/visdunneright/local_opt/layered-crossing-minimization/src"))
import csv
import random
import pickle
from layered_optimization.optimization import LayeredOptimizer
from layered_optimization.heuristics import improved_sifting


COMBO_MAP = ["CR", "Bend", "Angle", "Planar", "MinMax", "SymN", "SymH", "SymV", "SymR", "CRFair", "BendFair", "BendMin", "CR+Bend",  # 0-12
    "CR+Angle", "CR+Planar", "CR+MinMax", "CR+SymN", "CR+SymH", "CR+SymV", "CR+SymR", "CR+CRFair", "CR+BendFair", "CR+BendMin",  # 13-22
    "Bend (fixed x)", "Angle (fixed x)", "BendFair (fixed x)", "BendMin (fixed x)", "SymN (fixed x)", "SymH (fixed x)", "SymV (fixed x)", "SymR (fixed x)",  # 23-30
    "Bend+Angle (fixed x)", "Bend+BendFair (fixed x)", "Bend+BendMin (fixed x)", "Bend+SymN (fixed x)", "Bend+SymH (fixed x)", "Bend+SymV (fixed x)", "Bend+SymR (fixed x)"  # 31-37
] # angle = 2, 13, 24, 31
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


def run_func(combo_idx, data_path):
    opt = LayeredOptimizer(data_path)
    tlimit = TLIMIT
    combo_choice = COMBO_MAP[combo_idx]
    if combo_choice == "CR":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True)
    elif combo_choice == "Bend":
        res = opt.optimize_layout(cutoff_time=tlimit, edge_length_minimization=True)
    elif combo_choice == "Angle":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_angle=True, ca_use_tangent=True)
    elif combo_choice == "Planar":
        res = opt.optimize_layout(cutoff_time=tlimit, planarization=True)
    elif combo_choice == "MinMax":
        res = opt.optimize_layout(cutoff_time=tlimit, min_max_crossings=True)
    elif combo_choice == "CRFair":
        fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        while 0 not in fair_vals or 1 not in fair_vals:
            fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        fair_nds = [[v for v in opt.g.node_ids if fair_vals[v] == 0], [v for v in opt.g.node_ids if fair_vals[v] == 1]]
        opt.g.add_fairness_values(fair_nds)
        res = opt.optimize_layout(cutoff_time=tlimit, fairness_constraints=True, fairness_metric="crossings")
    elif combo_choice == "BendFair":
        fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        while 0 not in fair_vals or 1 not in fair_vals:
            fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        fair_nds = [[v for v in opt.g.node_ids if fair_vals[v] == 0], [v for v in opt.g.node_ids if fair_vals[v] == 1]]
        opt.g.add_fairness_values(fair_nds)
        res = opt.optimize_layout(cutoff_time=tlimit, fairness_constraints=True, fairness_metric="edge_length")
    elif combo_choice == "BendMin":
        res = opt.optimize_layout(cutoff_time=tlimit, bend_minimization=True)
    elif combo_choice == "SymN":
        res = opt.optimize_layout(cutoff_time=tlimit, horizontal_node_symmetry=True)
    elif combo_choice == "SymH":
        res = opt.optimize_layout(cutoff_time=tlimit, horizontal_edge_symmetry=True)
    elif combo_choice == "SymV":
        res = opt.optimize_layout(cutoff_time=tlimit, vertical_edge_symmetry=True)
    elif combo_choice == "SymR":
        res = opt.optimize_layout(cutoff_time=tlimit, rotation_edge_symmetry=True)
    elif combo_choice == "CR+Bend":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, edge_length_minimization=True)
    elif combo_choice == "CR+Angle":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, crossing_angle=True, ca_use_tangent=True)
    elif combo_choice == "CR+Planar":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, planarization=True)
    elif combo_choice == "CR+MinMax":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, min_max_crossings=True)
    elif combo_choice == "CR+CRFair":
        fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        while 0 not in fair_vals or 1 not in fair_vals:
            fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        fair_nds = [[v for v in opt.g.node_ids if fair_vals[v] == 0], [v for v in opt.g.node_ids if fair_vals[v] == 1]]
        opt.g.add_fairness_values(fair_nds)
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, fairness_constraints=True, fairness_metric="crossings")
    elif combo_choice == "CR+BendFair":
        fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        while 0 not in fair_vals or 1 not in fair_vals:
            fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        fair_nds = [[v for v in opt.g.node_ids if fair_vals[v] == 0], [v for v in opt.g.node_ids if fair_vals[v] == 1]]
        opt.g.add_fairness_values(fair_nds)
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, fairness_constraints=True, fairness_metric="edge_length")
    elif combo_choice == "CR+BendMin":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, bend_minimization=True)
    elif combo_choice == "CR+SymN":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, horizontal_node_symmetry=True)
    elif combo_choice == "CR+SymH":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, horizontal_edge_symmetry=True)
    elif combo_choice == "CR+SymV":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, vertical_edge_symmetry=True)
    elif combo_choice == "CR+SymR":
        res = opt.optimize_layout(cutoff_time=tlimit, crossing_minimization=True, rotation_edge_symmetry=True)
    elif combo_choice == "Bend (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, edge_length_minimization=True)
    elif combo_choice == "Angle (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, crossing_angle=True, ca_use_tangent=True)
    elif combo_choice == "BendFair (fixed x)":
        improved_sifting(opt.g)
        fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        while 0 not in fair_vals or 1 not in fair_vals:
            fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        fair_nds = [[v for v in opt.g.node_ids if fair_vals[v] == 0], [v for v in opt.g.node_ids if fair_vals[v] == 1]]
        opt.g.add_fairness_values(fair_nds)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, fairness_constraints=True,
                                  fairness_metric="edge_length")
    elif combo_choice == "BendMin (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, bend_minimization=True)
    elif combo_choice == "SymN (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, horizontal_node_symmetry=True)
    elif combo_choice == "SymH (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, horizontal_edge_symmetry=True)
    elif combo_choice == "SymV (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, vertical_edge_symmetry=True)
    elif combo_choice == "SymR (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, rotation_edge_symmetry=True)
    elif combo_choice == "Bend+Angle (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, crossing_angle=True, ca_use_tangent=True, edge_length_minimization=True)
    elif combo_choice == "Bend+BendFair (fixed x)":
        improved_sifting(opt.g)
        fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        while 0 not in fair_vals or 1 not in fair_vals:
            fair_vals = random.choices([0, 1], k=opt.g.n_nodes)
        fair_nds = [[v for v in opt.g.node_ids if fair_vals[v] == 0], [v for v in opt.g.node_ids if fair_vals[v] == 1]]
        opt.g.add_fairness_values(fair_nds)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, fairness_constraints=True,
                                  fairness_metric="edge_length", edge_length_minimization=True)
    elif combo_choice == "Bend+BendMin (fixed x)":
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, edge_length_minimization=True, bend_minimization=True)
    elif combo_choice == "Bend+SymN (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, horizontal_node_symmetry=True, edge_length_minimization=True)
    elif combo_choice == "Bend+SymH (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, horizontal_edge_symmetry=True, edge_length_minimization=True)
    elif combo_choice == "Bend+SymV (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, vertical_edge_symmetry=True, edge_length_minimization=True)
    elif combo_choice == "Bend+SymR (fixed x)":
        improved_sifting(opt.g)
        res = opt.optimize_layout(cutoff_time=tlimit, fix_x_vars=True, rotation_edge_symmetry=True, edge_length_minimization=True)

    gcr = opt.g.num_edge_crossings()
    bnds = sum(abs(e.n1.y - e.n2.y) for e in opt.g.edges)
    return sum(1 for nd in opt.g.nodes if not nd.is_anchor_node), sum(1 for ed in opt.g.edges if not ed.n1.is_anchor_node), opt.g.n_nodes, len(opt.g.edges), res.objval, gcr, bnds, res.runtime, res.status



if __name__ == "__main__":
    fls_per_bucket = {n: 200 for n in range(10, 241, 5)}
    fls_per_bucket[245] = 198
    # prefix = '/projects/visdunneright/local_opt/layered-crossing-minimization/datasets/'
    prefix = '../../../layered-crossing-minimization/datasets/'
    conditions = ['combo_idx']
    csv_header = ['Index', 'Data'] + conditions + ['Nodes', 'Edges', 'TotalNodes', 'TotalEdges', 'ObjVal', 'Crossings', 'EdgeLength', 'Runtime', 'Status']
    condition_map = {
        'combo_idx': list(range(len(COMBO_MAP)))
    }
    with open(".extras/data.bin", 'rb') as fdb:
        fl_and_tnodes = pickle.load(fdb)
    files = [v[0] for v in fl_and_tnodes]
    tnodes = [v[1] for v in fl_and_tnodes]

    if len(sys.argv) != 2:
        for combo_idx_iter in condition_map['combo_idx']:
            out_vars = [combo_idx_iter]
            csvpath = './results/' + '_'.join(str(x) for x in out_vars) + '_results.csv'
            idx = get_start_position(csvpath, csv_header)
            ct = 1
            cur_conds = [combo_idx_iter]
            print('Combination', ' + '.join([str(cond) for cond in cur_conds]))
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
                    out = run_func(combo_idx=combo_idx_iter, data_path=prefix + file)
                    insert_one(csvpath, [idx, file] + cur_conds + list(out))
                    idx += 1
                ct += 1
                last_nnds = nnds
    else:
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
                out = run_func(combo_idx=combo_idx_val, data_path=prefix + file)
                insert_one(csvpath, [idx, file] + [combo_idx_val] + list(out))
                idx += 1
            ct += 1
            last_nnds = nnds
