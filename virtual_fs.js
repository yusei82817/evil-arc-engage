/* In-memory virtual filesystem. Never accesses the user's real filesystem. */
(function(g){"use strict";
const files=new Map([["/workspace/main.eae","// EAE source workspace\nprint(1 + 2)"]]);
function normalize(path){const parts=[];for(const p of String(path||"").replace(/\\\\/g,"/").split("/")){if(!p||p===".")continue;if(p===".."){if(parts.length)parts.pop();}else parts.push(p);}return "/"+parts.join("/");}
function write(path,content){const p=normalize(path);files.set(p,String(content));return p;}
function read(path){const p=normalize(path);if(!files.has(p))throw Error("VFS: file not found: "+p);return files.get(p);}
function exists(path){return files.has(normalize(path));}
function remove(path){return files.delete(normalize(path));}
function list(path="/"){const dir=normalize(path).replace(/\/$/,"")+"/";const found=new Set();for(const p of files.keys())if(p.startsWith(dir)){const rest=p.slice(dir.length);found.add(rest.split("/")[0]);}return Array.from(found).sort();}
function snapshot(){return Array.from(files,([path,content])=>({path,content}));}
g.EAEVFS={normalize,write,read,exists,remove,list,snapshot};
})(window);
