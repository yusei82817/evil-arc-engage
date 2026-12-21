/* Language capability registry. Statuses describe real implementation coverage. */
(function(g){"use strict";
const entries=[
{id:"eae",name:"EAE",extension:".eae",kind:"native",status:"ready",detail:"独自バイトコードコンパイラ + VM"},
{id:"c",name:"C",extension:".c",kind:"interpreter",status:"subset",detail:"ブラウザー内C構文インタプリタ（基本型・演算・if/while・printfの一部）"},
{id:"cpp",name:"C++",extension:".cpp",kind:"interpreter",status:"subset",detail:"ブラウザー内C++構文インタプリタ（基本型・演算・if/while・coutの一部）"},
{id:"csharp",name:"C#",extension:".cs",kind:"interpreter",status:"subset",detail:"ブラウザー内C#構文インタプリタ（基本型・演算・if/while・Console出力）"},
{id:"python",name:"Python",extension:".py",kind:"interpreter",status:"subset",detail:"Python構文インタプリタ（代入・演算・print・if/while）"},
{id:"bash",name:"Bash",extension:".bash",kind:"shell",status:"subset",detail:"安全な仮想Bash（コマンド・変数・標準出力）"},
{id:"shell",name:"Shell",extension:".sh",kind:"shell",status:"subset",detail:"安全な仮想Shell（コマンド・変数・標準出力）"},
{id:"rust",name:"Rust",extension:".rs",kind:"interpreter",status:"subset",detail:"Rust構文インタプリタ（let・基本型・演算・println!の一部）"}
];
function get(id){return entries.find(x=>x.id===id)||null;}
function all(){return entries.map(x=>({...x}));}
g.EAELanguages={all,get};
})(window);
