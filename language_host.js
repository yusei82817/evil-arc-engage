/* In-browser language execution host. All adapters run inside the page sandbox. */
(function(g){"use strict";
const adapters=new Map();
function register(id,adapter){if(!g.EAELanguages.get(id))throw Error("Unknown language: "+id);if(!adapter||typeof adapter.run!=="function")throw TypeError("Adapter must expose run(source, context)");adapters.set(id,adapter);}
function available(id){return adapters.has(id);}
function run(id,source,context={}){const lang=g.EAELanguages.get(id);if(!lang)throw Error("Unknown language: "+id);const adapter=adapters.get(id);if(!adapter)throw Error(lang.name+"処理系はまだ実装されていません。現在の状態: "+lang.detail+"。外部コンパイラを呼び出さず、ブラウザー内実装として追加します。");return adapter.run(String(source),{...context,fs:g.EAEVFS,language:lang,limits:{steps:100000,outputBytes:1048576}});}
function status(){return g.EAELanguages.all().map(x=>({...x,available:available(x.id)}));}
g.EAELanguageHost={register,run,available,status};
})(window);
