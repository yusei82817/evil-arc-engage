# EVIL ARC ENGAGE

外部ライブラリ・CDN・npm・外部ランタイムを使用しない、HTML/CSS/JavaScript/WebAssemblyによる独自開発プレイグラウンド。

## アーキテクチャ
- `index.html` / `style.css`: IDE UI
- `action.js`: UIイベント
- `function.js`: エディタ・プレビュー・実行制御
- `script.js`: 起動シーケンス
- `lexer.js`: 字句解析（行・列情報つき）
- `parser.js`: 再帰下降式パーサー
- `bytecode.js`: EAE ASTからスタック型バイトコードへ変換
- `memory.js`: 上限付きオペランドスタック・変数メモリ
- `vm.js`: 命令フェッチ・デコード・実行
- `debugger.js`: ステップ実行・ブレークポイント・トレース
- `compiler.js`: コンパイラ統合窓口
- `runtime.js`: VMとデバッガの統合窓口
- `wasm_loader.js`: WebAssemblyロード・実行
- `core/eae_core.wasm`: 算術演算コア

## EAEサンプル
```
let width = 12
let height = 8
let area = width * height
print(area)
print((area + 4) / 2)
```

対応: 整数、変数宣言、代入、print、単項 +/−、四則演算、剰余、括弧、行コメント。演算優先順位を解析し、スタック型バイトコードに変換してVMで実行します。四則演算と剰余の実計算はWASMコアに委譲します。

## デバッグ
「1ステップ」ボタンでVMを1命令ずつ進められます。コンソールにPC・命令番号・スタック使用量を表示します。

## WASMモジュール
起動時に自作WASMコアを読み込みます。下部のファイル入力から別のWASMモジュールをロードし、エクスポートを確認できます。現時点では汎用ABIアダプターや任意言語ランタイムは未実装です。

## 起動
GitHub PagesなどHTTP(S)で配信してください。file://直開きではWASMのfetchが失敗する場合があります。

## 実装境界
現段階でWASMが担当するのは算術演算コアです。字句解析・構文解析・バイトコード生成・VM制御はJavaScript実装です。次段階ではWASM内部へVM実行ループとメモリ管理を移し、独自ABI、モジュール検証、言語フロントエンド拡張を進めます。C/Rust/Python/C#の標準ランタイムを内蔵したわけではありません。