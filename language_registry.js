/* Language capability registry. Statuses describe real implementation coverage. */
(function(g){"use strict";
const entries=[
{id:"eae",name:"EAE",extension:".eae",kind:"native",status:"ready",detail:"独自バイトコードコンパイラ + VM"},
{id:"c",name:"C",extension:".c",kind:"compiler",status:"planned",detail:"Cフロントエンド / WASMコード生成"},
{id:"cpp",name:"C++",extension:".cpp",kind:"compiler",status:"planned",detail:"C++フロントエンド / WASMコード生成"},
{id:"csharp",name:"C#",extension:".cs",kind:"runtime",status:"planned",detail:".NET互換ランタイム相当が必要"},
{id:"python",name:"Python",extension:".py",kind:"interpreter",status:"planned",detail:"Python構文解析器 / バイトコードVM"},
{id:"bash",name:"Bash",extension:".bash",kind:"shell",status:"planned",detail:"仮想シェル / コマンド実行器"},
{id:"shell",name:"Shell",extension:".sh",kind:"shell",status:"planned",detail:"POSIX系シェル構文 / 仮想シェル"},
{id:"rust",name:"Rust",extension:".rs",kind:"compiler",status:"planned",detail:"Rustフロントエンド / WASMコード生成"}
];
function get(id){return entries.find(x=>x.id===id)||null;}
function all(){return entries.map(x=>({...x}));}
g.EAELanguages={all,get};
})(window);
