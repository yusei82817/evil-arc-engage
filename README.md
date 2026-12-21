# EVIL ARC ENGAGE

外部ライブラリ・CDN・npm・外部コンパイラ・外部ランタイムを使用しない、HTML/CSS/JavaScript/WebAssemblyによるブラウザー内開発環境。

## 多言語化アーキテクチャ

- `language_registry.js`: 言語一覧、拡張子、対応状況
- `language_host.js`: 言語フロントエンドの登録・実行窓口
- `language_frontends.js`: 仮想Bash / Shellの初期コマンド処理系
- `virtual_fs.js`: ブラウザー内メモリ上の仮想ファイルシステム
- `wasm_loader.js`: WebAssemblyモジュールのロード
- `core/eae_core.wasm`: EAE算術演算コア

## 言語対応状況

| 言語 | 状態 | 備考 |
|---|---|---|
| EAE | 実装済み | 独自バイトコードコンパイラとVM |
| Bash | 初期実装 | 仮想コマンドのサブセット |
| Shell | 初期実装 | 仮想コマンドのサブセット |
| C | 未実装 | CフロントエンドとWASMコード生成が必要 |
| C++ | 未実装 | C++フロントエンドとWASMコード生成が必要 |
| C# | 未実装 | C#処理系と.NET互換ランタイム相当が必要 |
| Python | 未実装 | Python構文解析器と実行VMが必要 |
| Rust | 未実装 | RustフロントエンドとWASMコード生成が必要 |

「未実装」の言語は選択できますが、実行時に未実装であることを明示します。言語名だけを並べて対応済みと偽装することはしません。

## 仮想シェル

Bash / Shellモードで利用できるコマンド:
- `echo`, `printf`, `pwd`, `ls`, `cat`
- `touch`, `write`, `rm`, `cd`, `help`

これらはEAE内の仮想ファイルシステムだけを操作します。ホストOSのコマンド実行、実ファイルアクセス、任意プロセス起動は行いません。

## EAEサンプル

```eae
let width = 12
let height = 8
let area = width * height
print(area)
print((area + 4) / 2)
```

## セキュリティと制約

- 外部ライブラリ・CDN・npm・外部コンパイラを使用しません。
- 仮想シェルはホストOSへアクセスしません。
- ファイルシステムはページ内メモリ上の仮想領域です。
- WebAssemblyのロードは行いますが、現時点でC/C++/C#/Python/Rustの標準処理系を同梱したわけではありません。
- Bash / Shellは完全なPOSIX互換ではなく、安全な仮想コマンドの初期サブセットです。

## 起動

GitHub PagesなどHTTP(S)で配信してください。file://直開きではWASMのfetchが失敗する場合があります。
