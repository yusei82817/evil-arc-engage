/* EAE lexer: emits source-positioned tokens without dependencies. */
(function(g){"use strict";
const KEYWORDS=new Set(["let","print"]);
function tokenize(source){const out=[];let i=0,line=1,column=1;function push(type,value,startLine,startColumn){out.push({type,value,line:startLine,column:startColumn});}
while(i<source.length){const c=source[i],sl=line,sc=column;
if(c===" "||c==="\t"||c==="\r"){i++;column++;continue;}
if(c==="\n"){push("newline","\\n",sl,sc);i++;line++;column=1;continue;}
if(c==="/"&&source[i+1]==="/"){while(i<source.length&&source[i]!=="\n"){i++;column++;}continue;}
if(/[0-9]/.test(c)){let start=i;while(i<source.length&&/[0-9]/.test(source[i])){i++;column++;}push("number",Number(source.slice(start,i)),sl,sc);continue;}
if(/[A-Za-z_$]/.test(c)){let start=i;while(i<source.length&&/[A-Za-z0-9_$]/.test(source[i])){i++;column++;}const word=source.slice(start,i);push(KEYWORDS.has(word)?word:"identifier",word,sl,sc);continue;}
if("+-*/%()=;".includes(c)){push(c,c,sl,sc);i++;column++;continue;}
throw new SyntaxError("Unexpected character '"+c+"' at "+sl+":"+sc);
}
out.push({type:"eof",value:"",line,column});return out;
}
g.EAELexer={tokenize};
})(window);