# Cria a chave de assinatura do app (uma única vez) e gera o .aab assinado para a Play Store.
$ErrorActionPreference = 'Stop'
$jbr = 'D:\Android\Android Studio\jbr'
$pasta = Join-Path $env:USERPROFILE 'chaves-android'
$jks = Join-Path $pasta 'mural-estudos.jks'
$prop = Join-Path $pasta 'mural-estudos.properties'

if ((Test-Path $jks) -and (Test-Path $prop)) {
    Write-Host 'A chave já existe. Vou usar a mesma.'
} elseif ((Test-Path $jks) -or (Test-Path $prop)) {
    throw "Só um dos dois arquivos da chave existe em $pasta. Restaure o outro do seu backup antes de continuar."
} else {
    function Read-Senha($texto) {
        $s = Read-Host $texto -AsSecureString
        (New-Object System.Management.Automation.PSCredential('x', $s)).GetNetworkCredential().Password
    }
    $senha = Read-Senha 'Crie uma senha (8 ou mais letras e números, sem acentos nem símbolos)'
    if ($senha -notmatch '^[A-Za-z0-9]{8,}$') { throw 'Use só letras e números, com 8 ou mais caracteres.' }
    if ($senha -cne (Read-Senha 'Repita a senha')) { throw 'As senhas não são iguais.' }
    New-Item -ItemType Directory -Force $pasta | Out-Null
    $env:MURAL_SENHA = $senha
    & "$jbr\bin\keytool.exe" -genkeypair -keystore $jks -storetype PKCS12 -alias mural -keyalg RSA -keysize 4096 -validity 10950 -dname 'CN=Mural de Estudos' -storepass:env MURAL_SENHA
    $codigo = $LASTEXITCODE
    Remove-Item Env:MURAL_SENHA
    if ($codigo -ne 0) { throw 'O keytool não conseguiu criar a chave.' }
    $linhas = "storeFile=$($jks -replace '\\','/')", 'keyAlias=mural', "storePassword=$senha"
    [IO.File]::WriteAllLines($prop, $linhas)
    Write-Host "Chave criada em $pasta. Faça uma cópia dessa pasta em outro lugar seguro."
}

$env:JAVA_HOME = $jbr
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
Push-Location $PSScriptRoot
try {
    npm.cmd run sincronizar
    if ($LASTEXITCODE -ne 0) { throw 'Falha ao preparar os arquivos do app.' }
    Set-Location android
    .\gradlew.bat bundleRelease --console=plain
    if ($LASTEXITCODE -ne 0) { throw 'Falha ao gerar o AAB.' }
    $aab = Join-Path $PSScriptRoot 'android\app\build\outputs\bundle\release\app-release.aab'
    $destino = Join-Path $PSScriptRoot 'mural-de-estudos.aab'
    Copy-Item $aab $destino -Force
    Write-Host "Pronto para a Play Store: $destino"
} finally { Pop-Location }
