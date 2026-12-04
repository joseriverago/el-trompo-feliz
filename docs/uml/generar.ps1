# Genera los PNG de todos los diagramas de esta carpeta.
# Los .puml necesitan Java, PlantUML (plantuml.jar) y Graphviz (dot.exe); las rutas se pasan como
# parámetros o con las variables de entorno PLANTUML_JAR y GRAPHVIZ_DOT.
# 01a, 03, 05a, 05c, 07a, 08 y 09 se dibujan con Python (paquetes.py, subsistemas.py, implementacion.py y despliegue.py),
# que necesita Pillow (pip install pillow).
#
#   ./generar.ps1 -PlantUml C:\herramientas\plantuml.jar -Dot C:\herramientas\graphviz\bin\dot.exe
param(
  [string]$PlantUml = $env:PLANTUML_JAR,
  [string]$Dot = $env:GRAPHVIZ_DOT
)

if (-not $PlantUml -or -not (Test-Path $PlantUml)) {
  throw "No encuentro plantuml.jar. Pásalo con -PlantUml o define PLANTUML_JAR."
}
if ($Dot) { $env:GRAPHVIZ_DOT = $Dot }

$carpeta = $PSScriptRoot
$diagramas = Get-ChildItem -Path $carpeta -Filter *.puml | ForEach-Object { $_.FullName }
& java -jar $PlantUml -tpng -charset UTF-8 -o (Join-Path $carpeta "png") $diagramas
if ($LASTEXITCODE -ne 0) { throw "PlantUML terminó con errores." }

$scripts = "paquetes.py", "subsistemas.py", "implementacion.py", "despliegue.py"
foreach ($script in $scripts) {
  & python (Join-Path $carpeta $script)
  if ($LASTEXITCODE -ne 0) { throw "$script terminó con errores." }
}
Write-Output "Listo: $($diagramas.Count) diagramas de PlantUML y 7 de Python en $(Join-Path $carpeta 'png')"
