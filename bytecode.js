/* EAE bytecode compiler. Stack instructions are consumed by vm.js. */
(function(g){"use strict";
const OP={CONST:1,LOAD:2,STORE:3,ADD:4,SUB:5,MUL:6,DIV:7,MOD:8,NEG:9,POS:10,PRINT:11,POP:12,HALT:255};
function compile(ast){const code=[],constants=[],names=[],slots=Object.create(null);
function slot(name,declare){if(declare&&Object.prototype.hasOwnProperty.call(slots,name))throw SyntaxError("Variable already declared: "+name);if(!Object.prototype.hasOwnProperty.call(slots,name)){if(!declare)throw ReferenceError("Assignment to undeclared variable: "+name);slots[name]=names.length;names.push(name);}return slots[name];}
function emit(op,arg,loc){code.push({op,arg:arg===undefined?0:arg,line:loc&&loc.line||0,column:loc&&loc.column||0});}
function expr(n){if(n.kind==="number"){const index=constants.push(n.value)-1;emit(OP.CONST,index,n.loc);return;}if(n.kind==="variable"){emit(OP.LOAD,slot(n.name,false),n.loc);return;}if(n.kind==="unary"){expr(n.value);emit(n.op==="-"?OP.NEG:OP.POS,0,n.loc);return;}if(n.kind==="binary"){expr(n.left);expr(n.right);emit(({"+":OP.ADD,"-":OP.SUB,"*":OP.MUL,"/":OP.DIV,"%":OP.MOD})[n.op],0,n.loc);return;}throw Error("Unsupported AST node "+n.kind);}
for(const s of ast.body){expr(s.value);if(s.kind==="declare")emit(OP.STORE,slot(s.name,true),s.loc);else if(s.kind==="assign")emit(OP.STORE,slot(s.name,false),s.loc);else if(s.kind==="print")emit(OP.PRINT,0,s.loc);else emit(OP.POP,0,s.loc);}
emit(OP.HALT);return{version:1,code,constants,names,opcodes:OP};}
g.EAEBytecode={OP,compile};
})(window);