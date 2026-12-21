# EVIL ARC ENGAGE

外部ライブラリ・CDN・npm・外部ランタイムを使わない、HTML/CSS/JavaScript/WebAssemblyだけの開発プレイグラウンド。

## 構成
- `index.html`: UI
- `style.css`: UIデザイン
- `action.js`: ユーザー操作
- `function.js`: 共通関数・プレビュー
- `script.js`: 起動・モジュール管理
- `compiler.js`: EAE言語の字句解析・構文解析
- `runtime.js`: EAEインタプリタ。算術演算はWASMコアへ委譲
- `wasm_loader.js`: WASMロード・管理
- `core/eae_core.wasm`: 自作算術実行コア

## EAE言語（初期実装）
```
let width = 12
let height = 8
let area = width * height
print(area)
print((area + 4) / 2)
```
演算子: `+`, `-`, `*`, `/`, `%`, 単項 `-`。整数演算。変数宣言は `let name = expression`、代入は `name = expression`、出力は `print(expression)`。

## WASM
起動時に `core/eae_core.wasm` をロードし、算術演算をWASM関数へ渡します。WASMファイルをアップロードするとエクスポート一覧を表示し、`main` または `_start` があれば実行します。

## 起動
WebAssemblyの取得にはHTTP(S)配信が必要です。GitHub Pages等に配置してください。file://直開きではWASM取得が拒否される場合があります。

## 実装状況
第1段階です。構文解析と文の実行制御はJavaScript、算術命令の計算はWASMコアが担当します。任意のC/Rust/Python/C#ソースを直接コンパイルする機能や、WASMバイナリ全体を解析・再コンパイルする機能はまだありません。次段階で独自バイトコードVM、メモリ管理、モジュールABI、デバッガを実装します。