$ErrorActionPreference = "Stop"
$Root = $PSScriptRoot
$DistDir = Join-Path $Root "dist"
New-Item -ItemType Directory -Force -Path $DistDir | Out-Null

$ModuleFiles = @(
  "src/lib/reactBridge.js",
  "src/data/mindMapData.js",
  "src/components/CyberTunnelBg.js",
  "src/components/CyberHandOverlay.js",
  "src/components/AudienceSwitcher.js",
  "src/components/PresentationControls.js",
  "src/components/MindMapStage.js",
  "src/components/SlideStage.js",
  "src/App.js",
  "src/main.js"
)

$BundleParts = New-Object System.Collections.Generic.List[string]
$BundleParts.Add("(function () {")
$BundleParts.Add("  'use strict';")

foreach ($RelPath in $ModuleFiles) {
  $FullPath = Join-Path $Root $RelPath
  $Code = [System.IO.File]::ReadAllText($FullPath, [System.Text.Encoding]::UTF8)

  # Strip single-line and multi-line ES module imports
  $Code = [System.Text.RegularExpressions.Regex]::Replace(
    $Code,
    '(?m)^\s*import\s+[\s\S]*?\s+from\s+[''"][^''"]+[''"];?\s*$',
    ''
  )

  # Strip bare `export { ... };` re-export lines
  $Code = [System.Text.RegularExpressions.Regex]::Replace(
    $Code,
    '(?m)^\s*export\s*\{[^}]*\};?\s*$',
    ''
  )

  # Strip `export ` prefix on declarations
  $Code = [System.Text.RegularExpressions.Regex]::Replace(
    $Code,
    '(?m)^\s*export\s+(?=(const|let|var|function|class)\b)',
    ''
  )

  $BundleParts.Add("// === $RelPath ===")
  $BundleParts.Add($Code.Trim())
}

$BundleParts.Add("})();")
$AppBundle = [string]::Join("`n`n", $BundleParts)
$BundlePath = Join-Path $DistDir "app.bundle.js"
[System.IO.File]::WriteAllText($BundlePath, $AppBundle, [System.Text.Encoding]::UTF8)

# Read CSS and vendor libraries for 100% offline single-file HTML
$StylesCss = [System.IO.File]::ReadAllText((Join-Path $Root "styles.css"), [System.Text.Encoding]::UTF8)
$TailwindJs = [System.IO.File]::ReadAllText((Join-Path $Root "vendor/tailwindcss.js"), [System.Text.Encoding]::UTF8)
$ReactJs = [System.IO.File]::ReadAllText((Join-Path $Root "vendor/react.production.min.js"), [System.Text.Encoding]::UTF8)
$ReactDomJs = [System.IO.File]::ReadAllText((Join-Path $Root "vendor/react-dom.production.min.js"), [System.Text.Encoding]::UTF8)
$MotionJs = [System.IO.File]::ReadAllText((Join-Path $Root "vendor/framer-motion.js"), [System.Text.Encoding]::UTF8)
$HtmJs = [System.IO.File]::ReadAllText((Join-Path $Root "vendor/htm.umd.js"), [System.Text.Encoding]::UTF8)

function Escape-InlineScript([string]$js) {
  return $js.Replace("</script", "<\/script").Replace("</SCRIPT", "<\/SCRIPT")
}

$TailwindConfig = @"
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        display: ['Space Grotesk', 'Segoe UI', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'Segoe UI', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Cascadia Code', 'Consolas', 'monospace'],
      },
    },
  },
};
"@

$SingleFileHtml = @"
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>AI Impact Hub — Cyberpunk 3D Neon Mind Map Presentation</title>
  <meta name="description" content="Offline standalone interactive cyberpunk 3D neon mind map educating Students and Business Owners on how AI transforms industries and business processes." />
  <script>$(Escape-InlineScript $TailwindJs)</script>
  <script>$(Escape-InlineScript $TailwindConfig)</script>
  <style>
$StylesCss
  </style>
</head>
<body class="bg-[#0D0620] text-slate-50 antialiased selection:bg-fuchsia-500/40 selection:text-white">
  <div id="root"></div>
  <script>$(Escape-InlineScript $ReactJs)</script>
  <script>$(Escape-InlineScript $ReactDomJs)</script>
  <script>$(Escape-InlineScript $MotionJs)</script>
  <script>$(Escape-InlineScript $HtmJs)</script>
  <script>$(Escape-InlineScript $AppBundle)</script>
</body>
</html>
"@

$SingleFilePath = Join-Path $DistDir "index.html"
[System.IO.File]::WriteAllText($SingleFilePath, $SingleFileHtml, [System.Text.Encoding]::UTF8)

Write-Host "Built standalone bundle: $BundlePath"
Write-Host "Built offline single-file HTML: $SingleFilePath ($([math]::Round((Get-Item $SingleFilePath).Length / 1KB, 1)) KB)"
