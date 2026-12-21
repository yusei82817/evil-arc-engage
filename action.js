const html = document.getElementById('html');
const css = document.getElementById('css');
const js = document.getElementById('js');
const preview = document.getElementById('preview');

function render() {
  renderPreview(html.value, css.value, js.value, preview);
}
