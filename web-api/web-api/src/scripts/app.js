// src/scripts/app.js

document.addEventListener('DOMContentLoaded', () => {
    const fetchDataButton = document.getElementById('fetch-data-button');
    const accessTokenInput = document.getElementById('access-token');
    const monthSelect = document.getElementById('month-select');
    const summaryCard = document.getElementById('summary-card');
    const top10Loans = document.getElementById('top10-loans');
    const top10Authors = document.getElementById('top10-authors');

    fetchDataButton.addEventListener('click', () => {
        const accessToken = accessTokenInput.value;
        const selectedMonth = monthSelect.value;

        if (accessToken && selectedMonth) {
            fetchLibraryData(accessToken, selectedMonth);
        } else {
            alert('アクセストークンと集計月を入力してください。');
        }
    });

    function fetchLibraryData(token, month) {
        const apiUrl = `https://api.expolis.cloud/opendata/t/kure/v1/library-2?year_month=${month}`;
        
        fetch(apiUrl, {
            method: 'GET',
            headers: {
                'ecp-api-token': token
            }
        })
        .then(response => {
            if (!response.ok) {
                throw new Error('ネットワークエラーが発生しました。');
            }
            return response.json();
        })
        .then(data => {
            updateDashboard(data);
        })
        .catch(error => {
            console.error('データ取得エラー:', error);
            alert('データの取得に失敗しました。');
        });
    }

    function updateDashboard(data) {
        // サマリーカードの更新
        summaryCard.textContent = `最も貸し出された本: ${data.summary.mostBorrowedBook}`;

        // 貸し出し量トップ10の更新
        top10Loans.innerHTML = data.top10Loans.map(book => `<li>${book.title} - ${book.loans}回</li>`).join('');

        // 作家の人気トップ10の更新
        top10Authors.innerHTML = data.top10Authors.map(author => `<li>${author.name} - ${author.loans}回</li>`).join('');
    }
});