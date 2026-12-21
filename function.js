function renderPreview(htmlCode, cssCode, jsCode, previewFrame) {
  const full = `<!DOCTYPE html>
<html>
<head><style>${cssCode}</style></head>
<body>
${htmlCode}
<script>${jsCode}<\/script>
</body></html>`;
  previewFrame.srcdoc = full;
}
