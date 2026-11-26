param(
    [string]$CvatRoot = 'D:\cvat'
)

$ErrorActionPreference = 'Stop'
$ToolRoot = Split-Path -Parent $MyInvocation.MyCommand.Path

$Files = @(
    'cvat-ui\src\actions\settings-actions.ts',
    'cvat-ui\src\components\annotation-page\appearance-block.tsx',
    'cvat-ui\src\components\annotation-page\styles.scss',
    'cvat-ui\src\reducers\index.ts',
    'cvat-ui\src\reducers\settings-reducer.ts',
    'cvat-canvas3d\src\typescript\canvas3d.ts',
    'cvat-canvas3d\src\typescript\canvas3dView.ts'
)

if (-not (Test-Path -LiteralPath $CvatRoot -PathType Container)) {
    throw "Không tìm thấy source CVAT local: $CvatRoot"
}

foreach ($RelativePath in $Files) {
    $Source = Join-Path $ToolRoot $RelativePath
    $Destination = Join-Path $CvatRoot $RelativePath
    if (-not (Test-Path -LiteralPath $Source -PathType Leaf)) {
        throw "Thiếu file của 3DChill: $Source"
    }
    $DestinationDirectory = Split-Path -Parent $Destination
    New-Item -ItemType Directory -Force -Path $DestinationDirectory | Out-Null
    Copy-Item -LiteralPath $Source -Destination $Destination -Force
    Write-Host "Installed $RelativePath"
}

Write-Host '3DChill files installed into local CVAT source.'
Write-Host 'Next: docker compose -f docker-compose.yml -f docker-compose.dev.yml build cvat_ui'
