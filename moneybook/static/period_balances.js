function update_range() {
    start_year = $("#start_year").val();
    start_month = $("#start_month").val();
    end_year = $("#end_year").val();
    end_month = $("#end_month").val();
    window.location.href = `${period_balances_url}?start_year=${start_year}&start_month=${start_month}&end_year=${end_year}&end_month=${end_month}`;
}
function key_press_update_range(code) {
    //エンターキーなら
    if (code === 13) {
        update_range();
    }
}

function drawGraph() {
    const balances = document.querySelector("#monthly_balance");
    if (!balances) return;

    const data = Array.from(balances.children, item => {
        const [month, value] = item.textContent.split(",");
        return { month, period_balance: Number(value) };
    });
    drawBalanceChart(data, true);
}
