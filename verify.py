from pathlib import Path
import zipfile
with zipfile.ZipFile('Anglictinek.apk') as apk:
 assert apk.testzip() is None
 for name in Path('assets').rglob('*'):
  if name.is_file():assert name.read_bytes()==apk.read(str(name)),name
 assert not any(n.endswith('.mp3') for n in apk.namelist())
 assert 'assets/speech.js' in apk.namelist()
 print('APK verified')
