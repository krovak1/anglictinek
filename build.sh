#!/usr/bin/env bash
set -euo pipefail
BT=${BT:-$ANDROID_HOME/build-tools/36.0.0}
JAR=${JAR:-$ANDROID_HOME/platforms/android-36/android.jar}
export PATH="$JAVA_HOME/bin:$BT:$PATH"
mkdir -p build/classes build/dex
javac -source 8 -target 8 -classpath "$JAR" -d build/classes src/Main.java
d8 --min-api 24 --lib "$JAR" --output build/dex build/classes/cz/krovak1/anglictinek/*.class
aapt package -f -M AndroidManifest.xml -I "$JAR" -S res -A assets -F build/raw.apk
(cd build/dex && zip -q ../raw.apk classes.dex)
zipalign -f -p 4 build/raw.apk build/aligned.apk
KEY=${KEY:-$HOME/.android/anglictinek-test.jks}
if [[ ! -e "$KEY" ]];then
 mkdir -p "$(dirname "$KEY")"
 keytool -genkeypair -keystore "$KEY" -alias pip -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Anglictinek Development" -storepass android -keypass android
fi
apksigner sign --ks "$KEY" --ks-pass "${PASS:-pass:android}" --out Anglictinek.apk build/aligned.apk
apksigner verify --verbose Anglictinek.apk
