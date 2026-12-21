// wasm_loader.js
/**
 * C / C++ / Rust / Python / C# / Bash でコンパイルされたWASMモジュールを読み込む
 * @param {string} path wasmファイルへのパス
 * @param {Object} importObject インポートオブジェクト（言語ごとに調整）
 * @returns {WebAssembly.Instance|null}
 */
async function loadWasm(path, importObject = {}) {
  try {
    const response = await fetch(path);
    const bytes = await response.arrayBuffer();
    const result = await WebAssembly.instantiate(bytes, importObject);
    const instance = result.instance;
    console.log("✅ WASM loaded successfully!", instance);
    return instance;
  } catch (err) {
    console.error("❌ WASM load error:", err);
    return null;
  }
}

// === 言語・シェル別の標準的なimportObjectプリセット ===
const WasmImports = {
  // C / C++ (Emscripten)
  c_cpp: {
    env: {
      memory: new WebAssembly.Memory({ initial: 256 }),
      table: new WebAssembly.Table({ initial: 0, element: "anyfunc" })
    }
  },

  // Rust
  rust: {
    env: {
      memory: new WebAssembly.Memory({ initial: 256 })
    }
  },

  // Python (PyodideなどのWASMビルドの場合)
  python: {
    env: {
      memory: new WebAssembly.Memory({ initial: 1024 })
    }
  },

  // C# (Blazor / dotnet WASM)
  csharp: {
    env: {
      memory: new WebAssembly.Memory({ initial: 512 })
    }
  },

  // Bash (busybox-wasm / shell-wasm など)
  bash: {
    env: {
      memory: new WebAssembly.Memory({ initial: 1024 }),
      table: new WebAssembly.Table({ initial: 4, element: "anyfunc" })
    }
  }
};
