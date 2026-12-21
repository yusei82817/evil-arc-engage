/* EAE recursive-descent parser with conventional arithmetic precedence. */
(function(g){"use strict";
function parse(tokens){let p=0;const peek=()=>tokens[p],take=()=>tokens[p++],match=t=>peek().type===t;
function expect(t){if(!match(t)){const x=peek();throw new SyntaxError("Expected "+t+" at "+x.line+":"+x.column);}return take();}
function primary(){const t=take();if(t.type==="number")return{kind:"number",value:t.value,loc:t};if(t.type==="identifier")return{kind:"variable",name:t.value,loc:t};if(t.type==="("){const n=expression(0);expect(")");return n;}if(t.type==="-"||t.type==="+")return{kind:"unary",op:t.type,value:primary(),loc:t};throw new SyntaxError("Expected expression at "+t.line+":"+t.column);}
const precedence={"+":10,"-":10,"*":20,"/":20,"%":20};
function expression(min){let left=primary();while(precedence[peek().type]>=min){const op=take(),right=expression(precedence[op.type]+1);left={kind:"binary",op:op.type,left,right,loc:op};}return left;}
function statement(){if(match("let")){const start=take(),name=expect("identifier");expect("=");return{kind:"declare",name:name.value,value:expression(0),loc:start};}
if(match("identifier")&&tokens[p+1]&&tokens[p+1].type==="="){const name=take();take();return{kind:"assign",name:name.value,value:expression(0),loc:name};}
if(match("print")){const start=take();expect("(");const value=expression(0);expect(")");return{kind:"print",value,loc:start};}
return{kind:"expression",value:expression(0),loc:peek()};}
const body=[];while(!match("eof")){while(match("newline")||match(";"))take();if(match("eof"))break;body.push(statement());if(match(";"))take();if(!match("newline")&&!match("eof")){const t=peek();throw new SyntaxError("Expected end of line at "+t.line+":"+t.column);}while(match("newline"))take();}
return{kind:"program",body};
}
g.EAEParser={parse};
})(window);