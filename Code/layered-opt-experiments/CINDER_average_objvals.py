import altair as alt
import pandas as pd


if __name__ == "__main__":
    csv_paths = [0, 1, 2, 3, 4, 6, 7, 8, 9, 10, 11]
    for i, v in enumerate(csv_paths):
        csv_paths[i] = f"experiments/cinder_aesthetic_metrics/results/{v}_results.csv"
    names = ["Crossings", "Length", "Angle", "Planar", "Min-Max", "Horiz. Sym", "Vert. Sym", "Rot. Sym", "CR-Fair", "EL-Fair", "Bends"]                              # your bar names

    rows = []
    for name, path in zip(names, csv_paths):
        data = pd.read_csv(path)
        mean_val = data.loc[(data["Status"] == 2) & (data["TotalNodes"] < 100), "ObjVal"].mean()
        rows.append({"metric": name, "value": mean_val})

    df = pd.DataFrame(rows)

    base = alt.Chart(df).encode(
        x=alt.X("metric:N", title="Aesthetic Metric", sort=None,
                axis=alt.Axis(labelAngle=-45)),
        y=alt.Y("value:Q", title="Objective Value"),
    )

    bars = base.mark_bar()

    labels = base.mark_text(baseline="bottom", dy=-3).encode(
        text=alt.Text("value:Q", format=".2f")
    )

    chart = (bars + labels).properties(width=400, height=300, title="Mean Solo Objective Values")
    chart.save("Images/avg_obj_vals.html")


    csv_paths = [0, 1, 3, 4, 5, 6, 7, 21, 22]
    for i, v in enumerate(csv_paths):
        csv_paths[i] = f"experiments/cinder_sequential/results/{v}_results.csv"
    names = ["Length", "Angle",  "Horiz. Sym", "Vert. Sym", "Rot. Sym", "Fairness", "Bends", "Planar", "Min-Max"]
    colnames = ["EdgeLength","Angle","EdgeSymmetry","EdgeSymmetry","EdgeSymmetry","Fairness","Bends","Planar","MinMax"]

    rows = []
    rows.append({"metric": "Crossings", "value": 10.81})
    for name, path, col in zip(names, csv_paths, colnames):
        data = pd.read_csv(path)
        mean_val = data.loc[(data["Status"] == 2) & (data["TotalNodes"] < 100), col].mean()
        rows.append({"metric": name, "value": mean_val})

    df = pd.DataFrame(rows)

    base = alt.Chart(df).encode(
        x=alt.X("metric:N", title="Aesthetic Metric", sort=None,
                axis=alt.Axis(labelAngle=-45)),
        y=alt.Y("value:Q", title="Objective Value"),
    )

    bars = base.mark_bar()

    labels = base.mark_text(baseline="bottom", dy=-3).encode(
        text=alt.Text("value:Q", format=".2f")
    )

    chart = (bars + labels).properties(width=400, height=300, title="Mean objective values when optimized after edge crossings")
    chart.save("Images/avg_obj_vals_after_cr.html")
