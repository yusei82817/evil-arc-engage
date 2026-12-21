// JSファイルを動的に読み込む関数
function loadScript(src, callback) {
  const s = document.createElement('script');
  s.src = src;
  s.onload = callback;
  document.body.appendChild(s);
}

// 読み込み順：function → action → 最後に起動
loadScript('function.js', function(){
  loadScript('action.js', function(){
    html.oninput = render;
    css.oninput = render;
    js.oninput = render;
    render();
  });
});
