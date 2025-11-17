// Chart.jsを使用してデータを視覚化するためのJavaScriptファイル

// グラフを描画する関数
function renderChart(ctx, labels, data) {
    const chart = new Chart(ctx, {
        type: 'bar', // グラフの種類
        data: {
            labels: labels, // X軸のラベル
            datasets: [{
                label: '貸し出し量', // データセットのラベル
                data: data, // Y軸のデータ
                backgroundColor: 'rgba(75, 192, 192, 0.2)', // バーの背景色
                borderColor: 'rgba(75, 192, 192, 1)', // バーの境界線の色
                borderWidth: 1 // バーの境界線の幅
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true // Y軸を0から始める
                }
            }
        }
    });
}

// データを取得してグラフを描画する関数
async function fetchDataAndRenderChart(apiUrl, ctx) {
    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        
        const labels = data.map(item => item.title); // タイトルをラベルとして使用
        const values = data.map(item => item.borrowedCount); // 借りられた数をデータとして使用
        
        renderChart(ctx, labels, values); // グラフを描画
    } catch (error) {
        console.error('データの取得に失敗しました:', error);
    }
}

// 使用例
// const ctx = document.getElementById('myChart').getContext('2d');
// fetchDataAndRenderChart('API_URL_HERE', ctx); // API_URL_HEREを実際のAPI URLに置き換えてください