function drawGraph() {
    const data = JSON.parse(document.getElementById("monthly-data").textContent);
    for (const row of data) {
        row.month = row.label + "月";
    }

    drawMonthlyChart("barplot_inout", data, [
        { field: "income", name: "収入", color: 0x0000ff, column: true },
        { field: "outgo", name: "支出", color: 0xff0000, column: true },
        { field: "living_cost", name: "生活費", color: 0x00ff00 },
        { field: "salary", name: "給与", color: 0xffff00 },
        { field: "food_cost", name: "食費", color: 0xee7700 },
    ], { legend: true });

    drawMonthlyChart("lineplot_infra", data, [
        { field: "electricity_cost", name: "電気代", color: 0xffff00 },
        { field: "gus_cost", name: "ガス代", color: 0xff0000 },
        { field: "water_cost", name: "水道代", color: 0x0000ff },
        { field: "infra_cost", name: "合計", color: 0x000000 },
    ], { legend: true });

    drawMonthlyChart("barplot_inout_all", data, [
        { field: "all_income", name: "収入", color: 0x0000ff, column: true },
        { field: "all_outgo", name: "支出", color: 0xff0000, column: true },
    ]);

    drawBalanceChart(data);
}

function move_year() {
    year = $("#jump_year").val();
    window.location.href = statistics_url + "/" + year;
}
function key_press_move(code) {
    //エンターキーなら
    if (code === 13) {
        move_year();
    }
}
