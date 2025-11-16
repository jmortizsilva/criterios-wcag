# Script para añadir queSignifica y ejemplos a todos los criterios pendientes
$dataFile = "js/data.js"
$content = Get-Content $dataFile -Raw -Encoding UTF8

# Definir todos los queSignifica y ejemplos a añadir
$replacements = @(
    # 1.4.6
    @{
        Old = '    definition: "El texto tiene una relación de contraste de al menos 7:1 contra el fondo.",'
        New = '    definition: "El texto tiene una relación de contraste de al menos 7:1 contra el fondo.",
    queSignifica: "Versión MÁS ESTRICTA del criterio 1.4.3 (Contraste mínimo AA).\n\nAA requiere: 4.5:1 (texto normal), 3:1 (texto grande)\nAAA requiere: **7:1 (texto normal)**, **4.5:1 (texto grande)**\n\nEsto facilita lectura a personas con baja visión moderada (no requieren tecnología asistiva).\n\n**Herramientas**: Usa WebAIM Contrast Checker para verificar.",'
    }
)

foreach ($replacement in $replacements) {
    $content = $content -replace [regex]::Escape($replacement.Old), $replacement.New
}

$content | Set-Content $dataFile -Encoding UTF8 -NoNewline
Write-Host "Reemplazos completados"
