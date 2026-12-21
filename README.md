# EVIL ARC ENGAGE

外部ライブラリ・CDN・npm・外部コンパイラ・外部ランタイムを使用しない、HTML/CSS/JavaScript/WebAssemblyによるブラウザー内開発環境。

## 独自ブラウザーエンジン

`browser.html`からEAE Browser Engineの初期実装を起動できます。既存のChromium/Blink・WebKit・Gecko・WebViewにはページ描画を委任せず、独自HTML tokenizer/parser、独自DOM、CSS tokenizer/parser、スタイル計算、レイアウト、Canvas描画を通して表示します。

### 初期実装モジュール

- `engine/core.js`: モジュール登録、共通エラー、処理上限
- `engine/url.js`: HTTP(S) URLの解析、ドメイン入力のHTTPS補完、相対URL解決
- `engine/dom.js`: 独自Node / Element / Text / Document
- `engine/html_tokenizer.js` / `engine/html_parser.js`: HTMLトークン化とDOM構築
- `engine/css_tokenizer.js` / `engine/css_parser.js`: CSSトークン化とルール解析
- `engine/selectors.js` / `engine/style.js`: 初期CSSセレクター照合とスタイル計算
- `engine/layout.js`: 初期ブロックレイアウトとテキスト折り返し
- `engine/paint.js`: Canvas 2Dへの独自描画
- `engine/network.js` / `engine/resource_loader.js`: HTTP(S)取得、応答サイズ制限、スタイルシート収集
- `engine/js/`: 自作JavaScript tokenizer/parser/interpreter、隔離Realm、限定DOM/Console API、実行制限、classic script loader
- `engine/navigation.js`: HTML→独自DOM→classic JS→CSS→Layout→Canvas Paintのナビゲーションパイプライン
- `engine/events.js` / `engine/serializer.js` / `engine/diagnostics.js`: イベント基盤、DOMシリアライズ、診断情報

### JavaScriptエンジン

`engine/js/`には独自トークナイザー、構文解析器、字句環境、インタプリタ、隔離Realm、限定DOM/Console API、スクリプトローダーを実装しています。`let` / `const` / `var`、基本式、配列、関数宣言、return、if / else / while、プロパティアクセス、classic scriptの順次実行に対応する初期サブセットです。完全なECMAScript互換ではなく、モジュール、async/await、Promise、クラス、オブジェクトリテラル、完全なイベントループなどは未対応です。起動時に基本構文の自己テストを実行します。

### 現在の制限

これはブラウザーエンジンの**最初の基礎段階**です。CSSセレクター・レイアウト・HTMLエラー回復は限定的で、完全なECMAScript実装、完全なDOM Web API、フォーム操作、画像デコード、フォント、動画、MSE、WebSocket、Cookie、TLSの独自実装などは未完成です。ネットワーク転送にはブラウザーが提供するFetch APIを使用しており、独自HTTP/TLSスタックではありません。HTTP(S)のページ取得は可能ですが、ブラウザーの同一オリジンポリシー/CORSにより、接続先サーバーが許可しないクロスオリジン取得は失敗します。これはクライアント側JavaScriptだけでは安全に回避できません。また、HTML/CSS/JavaScriptの対応範囲、画像デコード、フォーム、動画、認証、Cookieなどが未完成のため、一般サイトやYouTubeとの互換性はまだありません。現在の文書サイズ上限は2 MBです。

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
