# kure-generic-dashboard-library
# クレ氏図書館利用状況ダッシュボード

呉市オープンデータAPIを使用して、図書館の使用状況を可視化するダッシュボードです。

## 🚀 ローカルでの使い方

1. python -m http.server 8000 or python3 -m http.server 8000
2. http://localhost:8000/
3. アクセストークンを入力
4. 集計月を選択
5. 「データ取得」ボタンをクリック

注意：内部でWeb APIからデータを取得するプログラムの実行には、サーバの起動が必要ため
Pythonの標準機能であるサーバ起動機能を一時的に使用する

ポイント：ブラウザのセキュリティをためサーバを起動しているが、Google Chromeなどの場合拡張機能で一時的にセキュリティ機能を避けることができる   
自己責任で拡張機能を使用することを薦める  
拡張機能：https://chromewebstore.google.com/detail/moesif-origincors-changer/digfbfaphojjndkpccljibejjbppifbc?hl=ja&pli=1  
拡張機能でEnable CORSを使用している時はブラウザでindex.htmlを直接開いてもAPIが利用できる

## ✨ 機能

- **サマリーカード**: 月ごとの最も貸し出された本を表示
- **貸し出し量トップ10**:月ごとの貸し出している量のトップ10を表示 
- **作家の人気トップ10**:月ごとの貸し出している本の作家トップ10を表示

## 🛠️ 技術スタック

- HTML5
- CSS3
- JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/) v4.4.0
- python（サーバ用）

## 📡 API仕様

- **ベースURL**: `https://api.expolis.cloud/opendata/t/kure/v1`
- **エンドポイント**: `//library-2?year_month=YYYY-MM`
- **認証**: `ecp-api-token` ヘッダーにアクセストークンを設定


## トラブルシュート
1. OSError: [Errno 48] Address already in use  
```python3 -m http.server 8000```の実行時に上記のようなエラーが出たら8000=>8001や8002に変える  
すでにポートが使用されているようなので、起動するポートを変えることで避ける  
番号を変えた場合はブラウザのアクセス先も変更する必要があるhttp://localhost:8000/

