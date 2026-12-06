// Windows, macOS ve Linux'ta çalışan izleme derlemesi (npm run playtest bunu çalıştırır).
// İstemciyi (splash + oyun) public/ içine, sunucuyu dist/server/ içine derler ve değişiklikleri izler.
import * as esbuild from 'esbuild'

const common = {
  bundle: true,
  logLevel: 'warning',
  sourcemap: 'linked',
  target: 'es2023',
}

const client = await esbuild.context({
  ...common,
  entryPoints: ['src/client/splash.ts', 'src/client/game.ts'],
  format: 'esm',
  outdir: 'public',
  platform: 'browser',
})

const server = await esbuild.context({
  ...common,
  entryPoints: ['src/server/index.ts'],
  format: 'cjs',
  outdir: 'dist/server',
  platform: 'node',
})

await Promise.all([client.watch(), server.watch()])
console.log('İzleniyor: src/client -> public/, src/server -> dist/server/')

const stop = async () => {
  await Promise.all([client.dispose(), server.dispose()])
  process.exit(0)
}
process.on('SIGINT', stop)
process.on('SIGTERM', stop)
