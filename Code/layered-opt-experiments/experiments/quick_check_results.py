import os
import csv
import warnings


def check_results_dir_for_completion(res_dir, smallest_bucket=10, bucket_size=5, files_in_bucket=200, cutoff=0.75, results_string="results", tlimit=600):
	for fl in os.listdir(res_dir):
		if results_string not in fl:
			print(f"\nSkipping file {fl}, not a results file.")
			continue
		print(f"\nChecking file {fl}!")
		with open(f"{res_dir}/{fl}", 'r') as fd:
			rdr = csv.reader(fd)
			first_line = next(rdr)
			tnodes_idx, st_idx, time_idx = first_line.index("TotalNodes"), first_line.index("Status"), first_line.index("Runtime")
			nfls = 0
			n_cutoff = 0
			idx = 0
			cur_bucket = smallest_bucket
			cutoff_buckets = []
			for ln in rdr:
				idx += 1
				if len(ln) <= tnodes_idx or len(ln) <= st_idx:
					warnings.warn(f"File {fl} short line around index {idx}, skipping")
					continue
				if int(ln[tnodes_idx]) // bucket_size * bucket_size == cur_bucket:
					nfls += 1
				else:
					if nfls != files_in_bucket:
						warnings.warn(f"File {fl} wrong num files in bucket {cur_bucket}, {nfls} != {files_in_bucket}")
					if n_cutoff > (1 - cutoff) * files_in_bucket:
						cutoff_buckets.append((cur_bucket, n_cutoff))
					nfls = 1
					n_cutoff = 0
					cur_bucket = int(ln[tnodes_idx]) // bucket_size * bucket_size
				if int(ln[st_idx]) != 2 or float(ln[time_idx]) > tlimit:
					n_cutoff += 1
					if int(ln[st_idx]) != 9 and int(ln[st_idx]) != 2:
						warnings.warn(f"File {fl} index {ln[0]} has weird status: {int(ln[st_idx])}")
			if n_cutoff > (1 - cutoff) * files_in_bucket:
				cutoff_buckets.append((cur_bucket, n_cutoff))
			if len(cutoff_buckets) > 1 or (len(cutoff_buckets) == 1 and cur_bucket not in [v[0] for v in cutoff_buckets]):
				warnings.warn(f"File {fl} ran long. The following bucket(s) were cut off: {[v[0] for v in cutoff_buckets]} with {[v[1] for v in cutoff_buckets]} timed-out files respectively.")
			if nfls != files_in_bucket:
				warnings.warn(f"File {fl} incomplete. Final bucket {cur_bucket}, {nfls} ({nfls - n_cutoff} completed in time) != {files_in_bucket}")
			elif n_cutoff / nfls <= 1 - cutoff:
				warnings.warn(f"File {fl} incomplete. Final bucket {cur_bucket}, {nfls - n_cutoff} completed > {100 * cutoff}% of {files_in_bucket}")


if __name__ == "__main__":
	print("\n\nSEQUENTIAL\n\n\n")
	check_results_dir_for_completion("cinder_sequential/results")
	print("\n\n\nHYBRID\n\n\n")
	check_results_dir_for_completion("cinder_hybrid/results")
	print("\n\n\nAM\n\n\n")
	check_results_dir_for_completion("cinder_aesthetic_metrics/results")
