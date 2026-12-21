/* Compiler facade: source -> tokens -> AST -> EAE bytecode. */
(function(g){"use strict";
function compile(source){const tokens=g.EAELexer.tokenize(source);const ast=g.EAEParser.parse(tokens);return g.EAEBytecode.compile(ast);}
g.EAECompiler={compile};
})(window);