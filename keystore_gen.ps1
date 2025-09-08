$keystorePassword = "mypassword123"
$keyPassword = "mypassword123"

$inputData = @"
$keystorePassword
$keystorePassword
John Doe
Development
MyCompany
MyCity
MyState
US
yes
"@

$inputData | & keytool -genkey -v -keystore mykeystore.keystore -alias mykeyalias -keyalg RSA -keysize 2048 -validity 10000
