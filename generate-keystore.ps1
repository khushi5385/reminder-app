# Generate a keystore for signing the APK
# Run this script in PowerShell with admin privileges
# Make sure Java JDK is installed and added to PATH

$keystorePath = "keystore/reminder-app.keystore"
$alias = "reminder-app"
$validity = 10000 # in days

# Generate the keystore
keytool -genkey -v -keystore $keystorePath -alias $alias -keyalg RSA -keysize 2048 -validity $validity

# Note: You'll be prompted to enter a password and other details
# Make sure to remember the password as it will be needed for building the APK

Write-Host "Keystore generated at: $keystorePath"
Write-Host "Make sure to add the keystore password to your environment variables:"
Write-Host "- ANDROID_KEYSTORE_PASSWORD=your_keystore_password"
Write-Host "- ANDROID_KEYSTORE_ALIAS_PASSWORD=your_alias_password"
