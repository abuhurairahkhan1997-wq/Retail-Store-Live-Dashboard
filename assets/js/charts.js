/*
 * charts.js: draws bar charts with Chart.js, and puts the same numbers
 * in a table under each chart for screen readers and anyone who prefers one.
 */
(function () {
  "use strict";

  const css = getComputedStyle(document.documentElement);
  const colour = (name) => css.getPropertyValue(name).trim();
  const charts = {};

  Chart.defaults.font.family = css.getPropertyValue("--font").trim();
  Chart.defaults.font.size = 13;
  Chart.defaults.color = colour("--ink-soft");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) Chart.defaults.animation = false;
  else Chart.defaults.animation.duration = 350;

  /* Writes each bar's value at its end. */
  const barLabels = {
    id: "barLabels",
    afterDatasetsDraw(chart, _args, options) {
      if (!options.format) return;
      const { ctx } = chart;
      const sideways = chart.options.indexAxis === "y";
      ctx.save();
      ctx.font = `600 12px ${Chart.defaults.font.family}`;
      ctx.fillStyle = colour("--ink");
      ctx.textAlign = sideways ? "left" : "center";
      ctx.textBaseline = sideways ? "middle" : "bottom";
      chart.getDatasetMeta(0).data.forEach((bar, i) => {
        const text = options.format(chart.data.datasets[0].data[i]);
        if (sideways) ctx.fillText(text, bar.x + 6, bar.y);
        else ctx.fillText(text, bar.x, bar.y - 4);
      });
      ctx.restore();
    },
  };
  Chart.register(barLabels);

  /* Break a long name over two lines so that it fits beside its bar. */
  function wrap(text, width = 20) {
    if (text.length <= width) return text;
    const cut = text.lastIndexOf(" ", width);
    return cut > 0 ? [text.slice(0, cut), text.slice(cut + 1)] : text;
  }

  /*
   * id       the chart's id in index.html
   * rows     [{ label, value, ... }]
   * options  { sideways, colour, format, tooltip(row), columns: [[heading, row => text]] }
   */
  function drawBars(id, rows, options) {
    const figure = document.getElementById(id);
    const canvas = figure.querySelector("canvas");
    const box = figure.querySelector(".chart-box");
    const hasData = rows.length > 0;

    figure.querySelector(".empty").hidden = hasData;
    box.hidden = !hasData;
    figure.querySelector("details").hidden = !hasData;
    if (options.sideways) box.style.height = `${Math.max(rows.length * 40 + 20, 110)}px`;

    const labels = rows.map((r) => (options.sideways ? wrap(r.label) : r.label.split(" ")));
    const values = rows.map((r) => r.value);
    if (charts[id]) {
      charts[id].$rows = rows;
      charts[id].data.labels = labels;
      charts[id].data.datasets[0].data = values;
      charts[id].resize();
      charts[id].update();
    } else {
      const valueAxis = { beginAtZero: true, display: false, bounds: "data" };
      const nameAxis = { grid: { display: false }, border: { color: colour("--line") },
        ticks: { autoSkip: false, color: colour("--ink") } };
      charts[id] = new Chart(canvas, {
        type: "bar",
        data: { labels, datasets: [{ data: values, backgroundColor: colour(options.colour || "--bar"),
          hoverBackgroundColor: colour("--ink-soft"), borderRadius: 3, maxBarThickness: options.sideways ? 22 : 56 }] },
        options: {
          indexAxis: options.sideways ? "y" : "x",
          responsive: true,
          maintainAspectRatio: false,
          layout: { padding: options.sideways ? { right: 62 } : { top: 24 } }, // room for the bar labels
          interaction: { mode: "nearest", axis: options.sideways ? "y" : "x", intersect: false },
          scales: options.sideways ? { x: valueAxis, y: nameAxis } : { x: nameAxis, y: valueAxis },
          plugins: {
            legend: { display: false },
            barLabels: { format: options.format },
            tooltip: { displayColors: false, padding: 10, callbacks: {
              title: (items) => charts[id].$rows[items[0].dataIndex].label,
              label: (item) => options.tooltip(charts[id].$rows[item.dataIndex]),
            } },
          },
        },
      });
      charts[id].$rows = rows;
    }

    fillTable(figure.querySelector("table"), options.columns, rows);
  }

  /* Text goes in with textContent, so data can never be read as HTML. */
  function fillTable(table, columns, rows) {
    const head = document.createElement("thead");
    const headRow = head.insertRow();
    for (const [heading, , isNumber] of columns) {
      const th = document.createElement("th");
      th.scope = "col";
      th.textContent = heading;
      if (isNumber) th.className = "number";
      headRow.append(th);
    }
    const body = document.createElement("tbody");
    for (const row of rows) {
      const tr = body.insertRow();
      for (const [, text, isNumber] of columns) {
        const td = tr.insertCell();
        td.textContent = text(row);
        if (isNumber) td.className = "number";
      }
    }
    table.replaceChildren(head, body);
  }

  window.Charts = { drawBars, fillTable, all: charts };
})();
