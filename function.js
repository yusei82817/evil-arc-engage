/* Shared UI, editor, compiler and multi-language controls. */
(function(g){"use strict";
const defaults={
eae:"// EAE bytecode + WASM VM demo\nlet width = 12\nlet height = 8\nlet area = width * height\nprint(area)\nprint((area + 4) / 2)",
c:"// Supported C subset\n#include <stdio.h>\nint main(void) {\n  int x = 4;\n  printf(\"C result: %d\\n\", x * 3);\n  return 0;\n}",
cpp:"// Supported C++ subset\n#include <iostream>\nint main() {\n  int x = 4;\n  std::cout << x * 3 << std::endl;\n  return 0;\n}",
csharp:"// Supported C# subset\nusing System;\nclass Program { static void Main() { int x = 4; Console.WriteLine(x * 3); } }",
python:"x = 4\ny = x * 3\nif y > 10:\n    print(y)",
bash:"# Virtual Bash demo\nGREETING=\"Hello from Bash\"\necho $GREETING\npwd\nhelp",
shell:"# Virtual Shell demo\necho Hello from Shell\nls /workspace\nhelp",
rust:"// Supported Rust subset\nfn main() {\n    let x: i32 = 4;\n    println!(\"{}\", x * 3);\n}",
html:"<main><h1>Evil Arc Engage</h1><p>独自プレイグラウンドへようこそ。</p></main>",
css:"body { font-family: system-ui; padding: 2rem; color: #182033; }\nh1 { color: #e72d83; }",
js:"console.log('Hello from the isolated preview.');"
};
const labels={eae:"EAE SOURCE",c:"C SOURCE",cpp:"C++ SOURCE",csharp:"C# SOURCE",python:"PYTHON SOURCE",bash:"BASH SCRIPT",shell:"SHELL SCRIPT",rust:"RUST SOURCE",html:"HTML DOCUMENT",css:"CSS STYLESHEET",js:"JAVASCRIPT"};
const editors={};let current="eae",debugSession=null;
function byId(id){return document.getElementById(id);}
function log(message,type="info"){const line=document.createElement("div");line.textContent="["+new Date().toLocaleTimeString()+"] "+message;if(type==="error")line.className="log-error";if(type==="success")line.className="log-success";const out=byId("console-output");out.appendChild(line);out.scrollTop=out.scrollHeight;}
function clearLog(){byId("console-output").textContent="";}
function captureEditor(){editors[current]=byId("code-editor").value;if(g.EAEVFS)g.EAEVFS.write("/workspace/main"+(g.EAELanguages.get(current)?.extension||".txt"),editors[current]);}
function updateLines(){byId("line-numbers").textContent=Array.from({length:byId("code-editor").value.split("\n").length},(_,i)=>i+1).join("\n");}
function switchEditor(name){if(!Object.prototype.hasOwnProperty.call(editors,name))return;current=name;byId("code-editor").value=editors[name];document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.editor===name));const selector=byId("language-select");if(selector&&g.EAELanguages.get(name))selector.value=name;byId("language-label").textContent=labels[name]||name.toUpperCase();const lang=g.EAELanguages.get(name);byId("language-status").textContent=lang?(g.EAELanguageHost.available(name)?(lang.status==="subset"?"SUBSET":"READY"):lang.status.toUpperCase()):"EDITOR";updateLines();debugSession=null;}
function renderPreview(){const html=editors.html,css=editors.css.replace(/<\/style/gi,"<\\/style"),js=editors.js.replace(/<\/script/gi,"<\\/script");const closeScript="</scr"+"ipt>";byId("preview").srcdoc="<!doctype html><html><head><meta charset=\"utf-8\"><style>"+css+"</style></head><body>"+html+"<script>try{"+js+"}catch(e){parent.postMessage({type:'EAE_PREVIEW_ERROR',message:String(e)},'*')}"+closeScript+"</body></html>";}
function compileCurrent(){captureEditor();const program=EAECompiler.compile(editors.eae);log("Lexer → Parser → Bytecode: "+program.code.length+" instruction(s).");log("Constants: "+program.constants.length+" · Variables: "+program.names.length);return program;}
function run(){captureEditor();clearLog();debugSession=null;try{if(current==="eae"){const program=compileCurrent();const result=EAERuntime.run(program,v=>log("» "+v,"success"));log("VM halted · "+result.steps+" steps · PC "+result.pc,"success");}else if(current==="html"||current==="css"||current==="js"){renderPreview();log("Preview updated.","success");}else{const result=EAELanguageHost.run(current,editors[current],{write:v=>log("» "+v,"success")});(result.output||[]).forEach(v=>log("» "+v,"success"));log(current.toUpperCase()+" finished · "+(result.steps||0)+" step(s)","success");}}catch(e){log(e.name+": "+e.message,"error");}}
function step(){captureEditor();try{if(current!=="eae"){log("ステップ実行は現在EAE VMのみ対応しています。");return;}if(!debugSession){clearLog();const program=compileCurrent();debugSession=EAERuntime.create(program,{write:v=>log("» "+v,"success"),onStep:info=>log("TRACE pc="+(info.pc-1)+" op="+info.instruction.op+" stack="+info.stackPointer)});log("Debugger ready. Press step again to advance.");return;}const result=debugSession.debug.step();if(result.status==="halted")log("VM halted · "+result.steps+" steps","success");else if(result.status==="breakpoint")log("Breakpoint at PC "+result.pc);else log("PC "+result.pc+" / stack "+debugSession.vm.memory.stackPointer);}catch(e){debugSession=null;log(e.name+": "+e.message,"error");}}
function init(){Object.keys(defaults).forEach(k=>editors[k]=defaults[k]);Object.keys(defaults).forEach(k=>{if(g.EAEVFS&&g.EAELanguages.get(k))g.EAEVFS.write("/workspace/main"+g.EAELanguages.get(k).extension,defaults[k]);});switchEditor("eae");}
g.EAEApp={byId,log,clearLog,captureEditor,updateLines,switchEditor,renderPreview,run,step,init,get currentEditor(){return current;}};
})(window);
