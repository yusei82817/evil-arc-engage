/* Dependency-free first-party shell adapters. Commands are virtual and cannot reach the host OS. */
(function(g){"use strict";
function tokenize(line){const out=[];let s="",q="",esc=false;for(const c of line){if(esc){s+=c;esc=false;continue;}if(c==="\\"&&q!=="'"){esc=true;continue;}if(q){if(c===q)q="";else s+=c;continue;}if(c==="'"||c==='"'){q=c;continue;}if(/\s/.test(c)){if(s){out.push(s);s="";}}else s+=c;}if(q)throw Error("Unclosed quote");if(s)out.push(s);return out;}
function shell(source,ctx){const fs=ctx.fs,out=[];let cwd="/workspace",steps=0;const lines=source.split(/\r?\n/);for(let n=0;n<lines.length;n++){let line=lines[n].trim();if(!line||line.startsWith("#"))continue;if(++steps>ctx.limits.steps)throw Error("Shell instruction limit exceeded");const a=tokenize(line),cmd=a.shift(),arg=a.join(" ");switch(cmd){
case "echo":out.push(arg);break;
case "printf":out.push(arg.replace(/\\n/g,"\n").replace(/\\t/g,"\t"));break;
case "pwd":out.push(cwd);break;
case "ls":out.push(fs.list(a[0]||cwd).join("  "));break;
case "cat":out.push(fs.read(a[0]));break;
case "touch":if(!a[0])throw Error("touch: missing path");if(!fs.exists(a[0]))fs.write(a[0],"");break;
case "write":if(a.length<2)throw Error("write: usage: write PATH CONTENT");fs.write(a[0],a.slice(1).join(" "));break;
case "rm":if(!a[0])throw Error("rm: missing path");if(!fs.remove(a[0]))out.push("rm: cannot remove '"+a[0]+"': no such file");break;
case "cd":{const p=fs.normalize((a[0]||"/workspace").startsWith("/")?a[0]:cwd+"/"+(a[0]||""));cwd=p;break;}
case "help":out.push("Virtual shell commands: echo, printf, pwd, ls, cat, touch, write, rm, cd, help");break;
default:throw Error("line "+(n+1)+": command not available in the virtual shell: "+cmd);
}}return{output:out,steps};}
g.EAELanguageHost.register("bash",{run:shell});
g.EAELanguageHost.register("shell",{run:shell});
})(window);
