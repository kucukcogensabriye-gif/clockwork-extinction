// Windows, macOS ve Linux'ta çalışan temizlik: dist/ klasörünü ve public/ içindeki derlenmiş .js dosyalarını siler.
import {readdirSync, rmSync} from 'node:fs'
import {join} from 'node:path'

rmSync('dist', {recursive: true, force: true})
for (const name of readdirSync('public')) {
  if (/\.js(\.map)?$|\.js\./.test(name)) rmSync(join('public', name), {force: true})
}
