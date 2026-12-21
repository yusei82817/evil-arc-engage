# EVIL ARC ENGAGE

外部ライブラリ・CDN・npm・外部コンパイラ・外部ランタイムを使用しない、HTML/CSS/JavaScript/WebAssemblyによるブラウザー内開発環境。

## 言語実行状況

| 言語 | 実行基盤 | 現在の対応範囲 |
|---|---|---|
| EAE | 独自コンパイラ + バイトコードVM | 整数、変数、四則演算、print |
| C | 自作構文解析器 + インタプリタ | 基本型、変数、算術・比較、if/while、printfの基本書式 |
| C++ | 自作構文解析器 + インタプリタ | 基本型、変数、算術・比較、if/while、coutの基本出力 |
| C# | 自作構文解析器 + インタプリタ | 基本型、変数、算術・比較、if/while、Console.WriteLine |
| Python | 自作構文解析器 + インタプリタ | 代入、数値・文字列、演算、print、if/else/while |
| Bash | 仮想シェル | echo、printf、pwd、ls、cat、touch、write、rm、cd、変数 |
| Shell | 仮想シェル | 安全な仮想コマンド群・変数 |
| Rust | 自作構文解析器 + インタプリタ | let、基本型、演算、println!の基本書式 |

C/C++/C#/Python/Rustは、ブラウザー内に実装した独自インタプリタによる**対応サブセット**です。各言語の公式コンパイラや標準ライブラリ全体と互換ではありません。未対応の構文・ライブラリはエラーになります。

## 実行基盤

- `language_registry.js`: 言語一覧と対応範囲
- `language_host.js`: フロントエンド登録・実行窓口
- `language_frontends.js`: C / C++ / C# / Python / Rustの自作インタプリタと仮想Bash / Shell
- `virtual_fs.js`: ページ内メモリ上の仮想ファイルシステム
- `wasm_loader.js`: WebAssemblyロード
- `core/eae_core.wasm`: EAEおよび対応言語インタプリタから利用する整数算術コア

整数の加減乗除・剰余はWebAssemblyコアへ委譲します。構文解析と実行制御は現在JavaScriptです。C/C++/C#/Python/Rustのソースコードを直接WebAssemblyへコンパイルする機能は、まだ実装されていません。

## 共通サブセット

- 整数・小数・文字列・真偽値の一部
- 変数宣言または代入
- 四則演算・剰余・比較・論理演算
- print / printf / Console.WriteLine / cout / println! の基本出力
- if / else / while（言語ごとに対応範囲が異なります）
- 実行ステップ数・ループ回数・出力サイズ・ブロック深度の制限

関数定義、クラス、ジェネリクス、ポインタ、メモリ管理、標準ライブラリ、例外、モジュールなどは未対応です。

## 安全性

- ShellはホストOSのコマンドやプロセスを起動しません。
- ファイル操作は仮想ファイルシステム内に限定されます。
- インタプリタは `eval` / `Function` を使わず、自作パーサーでソースを解析します。

## 起動

GitHub PagesなどHTTP(S)で配信してください。file://直開きではWASMのfetchが失敗する場合があります。
