# kure-generic-dashboard-library
# クレ氏図書館利用状況ダッシュボード

このプロジェクトは、呉市オープンデータAPIを使用して図書館の利用状況を可視化するダッシュボードを作成するためのものです。

## 🚀 プロジェクト構成

- `src/index.html`: ダッシュボードのメインHTMLファイル。必要なCSSとJavaScriptファイルをリンクし、ダッシュボードの構造を定義します。
- `src/styles/style.css`: ダッシュボードのスタイルを定義するCSSファイル。レイアウト、フォント、色などのスタイルを設定します。
- `src/scripts/app.js`: ダッシュボードのメインロジックを含むJavaScriptファイル。ユーザーインターフェースの操作やAPIからのデータ取得を管理します。
- `src/scripts/api.js`: APIとの通信を担当するJavaScriptファイル。データの取得や送信を行う関数を定義します。
- `src/scripts/chart.js`: Chart.jsを使用してデータを視覚化するためのJavaScriptファイル。グラフやチャートの描画を行います。
- `src/assets/data`: ダッシュボードで使用するデータファイルを格納するフォルダ。APIから取得したデータや静的データを保存します。
- `package.json`: npmの設定ファイル。プロジェクトの依存関係やスクリプトをリストします。

## 🚀 ローカルでの使い方

1. `python -m http.server 8000` または `python3 -m http.server 8000` を実行します。
2. ブラウザで `http://localhost:8000/` にアクセスします。
3. アクセストークンを入力します。
4. 集計月を選択します。
5. 「データ取得」ボタンをクリックします。

## ✨ 機能

- **サマリーカード**: 月ごとの最も貸し出された本を表示
- **貸し出し量トップ10**: 月ごとの貸し出している量のトップ10を表示 
- **作家の人気トップ10**: 月ごとの貸し出している本の作家トップ10を表示

## 🛠️ 技術スタック

- HTML5
- CSS3
- JavaScript (ES6+)
- [Chart.js](https://www.chartjs.org/) v4.4.0
- Python（サーバ用）

## 📡 API仕様

- **ベースURL**: `https://api.expolis.cloud/opendata/t/kure/v1`
- **エンドポイント**: `//library-2?year_month=YYYY-MM`
- **認証**: `ecp-api-token` ヘッダーにアクセストークンを設定

## トラブルシュート

1. OSError: [Errno 48] Address already in use  
   `python3 -m http.server 8000` の実行時に上記のようなエラーが出たら8000を8001や8002に変えてください。  
   すでにポートが使用されているため、起動するポートを変えることで回避できます。  
   番号を変えた場合はブラウザのアクセス先も変更する必要があります。