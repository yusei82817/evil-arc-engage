/* Small instruction debugger: stepping, breakpoints and trace history. */
(function(g){"use strict";
function create(vm,options={}){const breaks=new Set(options.breakpoints||[]),trace=[];let paused=false;
function step(){if(vm.halted)return{status:"halted"};const before=vm.pc;if(breaks.has(before)&&!paused){paused=true;return{status:"breakpoint",pc:before};}paused=false;const result=vm.step();trace.push({pc:before,result});if(trace.length>2000)trace.shift();return{status:result.halted?"halted":"stepped",...result};}
function run(limit=100000){let count=0;while(!vm.halted&&count++<limit){const r=step();if(r.status==="breakpoint")return r;}return vm.halted?{status:"halted",steps:vm.steps}:{status:"limit"};}
return{step,run,toggleBreakpoint(pc){if(breaks.has(pc))breaks.delete(pc);else breaks.add(pc);return breaks.has(pc);},get breakpoints(){return Array.from(breaks).sort((a,b)=>a-b);},get trace(){return trace.slice();},get paused(){return paused;}};}
g.EAEDebugger={create};
})(window);