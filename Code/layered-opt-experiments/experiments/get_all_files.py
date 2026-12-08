import os
import random
import pickle
from layered_optimization import read_data

"""
Code to generate a list of files by crawling a directory.
	-> normalize_filecount_per_bin() trims the list of files to the desired proportions (#tnodes / fixed size bin)
Also will read the graphs and calculate the total nodes, and sort the list on it.
Saves the list to a file (write_data_to_pickle_file) and prints statistics (tnodes_statistics).
Also can remove all files in the directory that are not part of the selected list.
"""

def crawl_dirs_of_files_dataset(dataset_dir, data_file_type, flat_dir=False, include_dir_name=False):
	graph_files = []
	if flat_dir:
		for fname in os.listdir(dataset_dir):
			if data_file_type is None or os.path.splitext(fname)[1] == data_file_type:
				graph_files.append(f"{os.path.basename(os.path.normpath(dataset_dir)) + '/' if include_dir_name else ''}{fname}")
	else:
		for item in os.listdir(dataset_dir):
			if os.path.isdir(dataset_dir + '/' + item):
				for fname in os.listdir(dataset_dir + '/' + item):
					if data_file_type is None or os.path.splitext(fname)[1] == data_file_type:
						graph_files.append(f"{os.path.basename(os.path.normpath(dataset_dir)) + '/' if include_dir_name else ''}{item}/{fname}")
	return graph_files


def get_tnodes(list_of_files, dir_prefix):
	file_and_tnode_list = []
	for fl in list_of_files:
		gr = read_data.read(f"{dir_prefix}/{fl}")
		file_and_tnode_list.append((fl, gr.n_nodes))
	return file_and_tnode_list


def tnodes_statistics(files_and_tnode_list, binsize):
	tnode_bin_counts = {}
	for item in files_and_tnode_list:
		item_bin = int(item[1] / binsize) * binsize
		if item_bin not in tnode_bin_counts:
			tnode_bin_counts[item_bin] = 0
		tnode_bin_counts[item_bin] += 1
	return tnode_bin_counts


def sort_files_and_tnodes(list_of_files_and_tnodes):
	list_of_files_and_tnodes.sort(key = lambda x: x[1])
	return list_of_files_and_tnodes


def normalize_filecount_per_bin(list_of_files_and_tnodes, max_files_per_bin, binsize, bin_endpoints):
	first_bin, last_bin = bin_endpoints[0], bin_endpoints[1]
	new_list_of_files_and_tnodes = []

	for bin_val in range(first_bin, last_bin + 1, binsize):
		fl_indices = []
		for idx in range(len(list_of_files_and_tnodes)):
			if bin_val <= list_of_files_and_tnodes[idx][1] < bin_val + binsize:
				fl_indices.append(idx)
		if len(fl_indices) < max_files_per_bin:
			print(f"Warning: not enough files in bin {bin_val}, {len(fl_indices)} / {max_files_per_bin}")
			pick_indices = fl_indices
		else:
			pick_indices = random.sample(fl_indices, k=max_files_per_bin)

		if pick_indices:
			new_list_of_files_and_tnodes += [list_of_files_and_tnodes[i] for i in pick_indices]

	return new_list_of_files_and_tnodes


def write_data_to_pickle_file(exp_directory, data_to_write):
	if not os.path.isdir(f"{exp_directory}/.extras"):
		os.mkdir(f"{exp_directory}/.extras")
	with open(f"{exp_directory}/.extras/data.bin", 'wb') as fdb:
		pickle.dump(data_to_write, fdb)


def remove_all_files_not_in_dataset(list_of_files_and_tnodes, dataset_dir, data_file_type):
	lof_set = set(v[0] for v in list_of_files_and_tnodes)
	for item in os.listdir(dataset_dir):
		if os.path.isdir(dataset_dir + '/' + item):
			for fname in os.listdir(dataset_dir + '/' + item):
				if os.path.splitext(fname)[1] == data_file_type and f"{item}/{fname}" not in lof_set:
					os.remove(f"{dataset_dir}/{item}/{fname}")


def read_data_bin_file(exp_directory):
	with open(f"{exp_directory}/.extras/data.bin", 'rb') as fdb:
		dat = pickle.load(fdb)
	return dat


if __name__ == "__main__":
	dlocation_sf = "../../layered-crossing-minimization/datasets/random_graphs/scale_free"
	dlocation_lg = "../../layered-crossing-minimization/datasets/random_graphs/uniform_layered"
	dlocation_exp = "./cinder_aesthetic_metrics"
	dlocation_att = "../../layered-crossing-minimization/datasets/north"
	dlocation_rl = "../../layered-crossing-minimization/datasets/Rome-Lib"

	fllist = crawl_dirs_of_files_dataset(dlocation_lg, ".lgbin", flat_dir=False)
	with_tnodes = get_tnodes(fllist, dlocation_lg)
	with_tnodes = [("random_graphs/uniform_layered/" + fl, tn) for (fl, tn) in with_tnodes]
	sorted_files = sort_files_and_tnodes(with_tnodes)
	final_files_lg = normalize_filecount_per_bin(sorted_files, 100, 5, (10, 245))

	fllist = crawl_dirs_of_files_dataset(dlocation_rl, None, flat_dir=False)
	with_tnodes_rl = get_tnodes(fllist, dlocation_rl)
	with_tnodes_rl = [("Rome-Lib/" + fl, tn) for (fl, tn) in with_tnodes_rl]

	fllist = crawl_dirs_of_files_dataset(dlocation_att, ".graphml", flat_dir=True)
	with_tnodes_att = get_tnodes(fllist, dlocation_att)
	with_tnodes_att = [("north/" + fl, tn) for (fl, tn) in with_tnodes_att]

	sorted_files_att_and_rome = sort_files_and_tnodes(with_tnodes_att + with_tnodes_rl)
	final_files_att_and_rome = normalize_filecount_per_bin(sorted_files_att_and_rome, 100, 5, (10, 245))

	final_files_all = final_files_lg + final_files_att_and_rome
	final_files_all = sort_files_and_tnodes(final_files_all)

	write_data_to_pickle_file(dlocation_exp, final_files_all)
	print(tnodes_statistics(final_files_all, 5))
	print(final_files_all)


	# remove_all_files_not_in_dataset(final_files_lg, dlocation_lg, ".lgbin")

	# WE WANT: 100/5-node-bin for random layered graphs, 100/5-node-bin for Rome & ATT.
	# Ignore the 250 bin that has less, it's fine


	all_files = read_data_bin_file(dlocation_exp)
	print(tnodes_statistics(all_files, 5))
