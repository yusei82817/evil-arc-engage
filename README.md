# EVIL ARC ENGAGE

外部ライブラリ・CDN・npm・外部コンパイラ・外部ランタイムを使用しない、HTML/CSS/JavaScript/WebAssemblyによるブラウザー内開発環境。

## 言語実行状況

| 言語 | 実行基盤 | 現在の対応範囲 |
|---|---|---|
| EAE | 独自コンパイラ + バイトコードVM | 整数、変数、四則演算、print |
| C | 自作構文解析器 + インタプリタ | 基本型、変数、算術・比較、if/while、printfの基本書式 |
| C++ | 自作構文解析器 + インタプリタ | 基本型、変数、算術・比較、if/while、coutの基本出力 |
| C# | 自作構文解析器 + インタプリタ | 基本型、変数、算術・比較、if/while、Console.WriteLine |
| Python | 自作構文解析器 + インタプリタ | 代入、数値・文字列、演算、print、if/while |
| Bash | 仮想シェル | echo、printf、pwd、ls、cat、touch、write、rm、cd、help |
| Shell | 仮想シェル | 安全な仮想コマンド群 |
| Rust | 自作構文解析器 + インタプリタ | let、基本型、算術・比較、if/while、println!の基本書式 |

C/C++/C#/Python/Rustは、ブラウザー内に実装した独自インタプリタによる**対応サブセット**です。各言語の公式コンパイラや標準ライブラリ全体と互換ではありません。未対応の構文・ライブラリはエラーになります。

## 実行基盤

- `language_registry.js`: 言語一覧と対応範囲
- `language_host.js`: フロントエンド登録・実行窓口
- `language_frontends.js`: C / C++ / C# / Python / Rustの自作インタプリタ
- `virtual_fs.js`: ページ内メモリ上の仮想ファイルシステム
- `wasm_loader.js`: WebAssemblyロード
- `core/eae_core.wasm`: EAE算術演算コア

## 共通サブセット

対応している基本機能:
- 整数・小数・文字列・真偽値の一部
- 変数宣言または代入
- 四則演算・剰余・比較・論理演算
- print / printf / Console.WriteLine / cout / println! の基本出力
- if / else / while
- 実行ステップ数・出力サイズ・ブロック深度の制限

言語ごとに構文差があるため、完全な言語仕様ではありません。特に関数定義、クラス、ジェネリクス、ポインタ、メモリ管理、標準ライブラリ、例外、モジュールなどは未対応です。

## 安全性

- ShellはホストOSのコマンドやプロセスを起動しません。
- ファイル操作は仮想ファイルシステム内に限定されます。
- 実行ステップ数、ループ回数、ブロック深度、出力サイズに上限を設けています。
- インタプリタは `eval` / `Function` を使わず、ソースを自作パーサーで解析します。

## 起動

GitHub PagesなどHTTP(S)で配信してください。file://直開きではWASMのfetchが失敗する場合があります。
