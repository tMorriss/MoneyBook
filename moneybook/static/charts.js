function drawBalanceChart(data, rotateLabels = false) {
    drawMonthlyChart("lineplot_monthly_balance", data, [
        { field: "period_balance", name: "残高", color: 0x00ff00 },
    ], { rotateLabels });
}

function drawMonthlyChart(id, data, fields, { legend = false, rotateLabels = false } = {}) {
    const root = am5.Root.new(id);
    root.setThemes([am5themes_Animated.new(root), am5themes_Kelly.new(root)]);
    const chart = root.container.children.push(am5xy.XYChart.new(root, {
        layout: root.verticalLayout,
    }));

    const renderer = am5xy.AxisRendererX.new(root, {
        minGridDistance: 1,
        cellStartLocation: 0.1,
        cellEndLocation: 0.9,
    });
    if (rotateLabels) {
        renderer.labels.template.setAll({ rotation: -90, centerX: am5.p100, centerY: am5.p50 });
    }
    const xAxis = chart.xAxes.push(am5xy.CategoryAxis.new(root, {
        categoryField: "month",
        renderer,
    }));
    xAxis.data.setAll(data);

    // マイナス残高を含む場合は下限を自動調整する
    const yAxis = chart.yAxes.push(am5xy.ValueAxis.new(root, {
        renderer: am5xy.AxisRendererY.new(root, {}),
        min: data.some(row => fields.some(({ field }) => row[field] < 0)) ? undefined : 0,
    }));

    for (const { field, name, color, column } of fields) {
        const Series = column ? am5xy.ColumnSeries : am5xy.LineSeries;
        const series = chart.series.push(Series.new(root, {
            xAxis, yAxis, name,
            categoryXField: "month",
            valueYField: field,
            fill: am5.color(color),
            stroke: am5.color(color),
        }));
        const tooltipText = "{categoryX}\n{name}: {valueY}円";
        if (column) {
            series.columns.template.setAll({ width: am5.p100, strokeWidth: 0, tooltipText });
        } else {
            series.strokes.template.set("strokeWidth", 3);
            series.bullets.push(() => am5.Bullet.new(root, {
                sprite: am5.Circle.new(root, { radius: 5, fill: series.get("fill"), tooltipText }),
            }));
        }
        series.data.setAll(data);
        series.appear();
    }

    if (legend) {
        const key = chart.children.push(am5.Legend.new(root, { x: am5.p50, centerX: am5.p50 }));
        key.data.setAll(chart.series.values);
    }
}
