/* Runtime facade for regular execution and debugger sessions. */
(function(g){"use strict";
function create(program,options={}){const vm=g.EAEVM.create(program,options);const debug=g.EAEDebugger.create(vm,options);return{vm,debug};}
function run(program,write){const session=create(program,{write});return session.vm.run();}
g.EAERuntime={create,run};
})(window);