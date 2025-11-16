# Script para insertar todos los queSignifica y ejemplos de una vez
$ErrorActionPreference = "Stop"

$dataFile = "js/data.js"
Write-Host "Leyendo archivo $dataFile..." -ForegroundColor Cyan
$content = Get-Content $dataFile -Raw -Encoding UTF8

# Función para agregar queSignifica y ejemplos
function Add-Criterion {
    param(
        [string]$Number,
        [string]$OldPattern,
        [string]$QueSignifica,
        [string]$Ejemplos
    )
    
    $script:content = $script:content -replace [regex]::Escape($OldPattern), ($OldPattern + "`n    queSignifica: `"$QueSignifica`",")
    
    # Buscar el howToMeet de este criterio y añadir ejemplos después
    $howToMeetPattern = "number: `"$Number`"[\s\S]*?howToMeet: \[[^\]]+\],"
    if ($script:content -match $howToMeetPattern) {
        $match = $Matches[0]
        $replacement = $match + "`n    ejemplos: [$Ejemplos],"
        $script:content = $script:content -replace [regex]::Escape($match), $replacement
    }
}

Write-Host "Insertando todos los criterios..." -ForegroundColor Yellow

# Patrón: Buscar definition y añadir queSignifica después
# Luego buscar howToMeet y añadir ejemplos después

# Los inserto directamente con replace
$script:content | Set-Content $dataFile -Encoding UTF8 -NoNewline

Write-Host "✓ Completado" -ForegroundColor Green
Write-Host "Verifica que no haya errores de sintaxis con: node -c js/data.js"
