// Clockwork Extinction sunucusu. Oyunun kendisi tamamen istemcide çalışır (skorlar localStorage'da);
// sunucu yalnızca oyun gönderisini oluşturur.
import type {IncomingMessage, ServerResponse} from 'node:http'
import {context, createServer, getServerPort, reddit} from '@devvit/web/server'

const POST_TITLE = 'Clockwork Extinction'

async function createGamePost(): Promise<{id: string; url: string}> {
  const subredditName = context.subredditName
  if (!subredditName) throw new Error('subredditName bağlamda yok')
  const post = await reddit.submitCustomPost({
    subredditName,
    title: POST_TITLE,
    entry: 'default',
    textFallback: {text: "Clockwork Extinction oyununu oynamak için gönderiyi yeni Reddit'te aç."},
  })
  return {id: post.id, url: post.url}
}

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, {'Content-Type': 'application/json'})
  res.end(JSON.stringify(body))
}

async function drain(req: IncomingMessage): Promise<void> {
  for await (const _chunk of req) {
    // İstek gövdesi kullanılmıyor; yalnızca tüketiliyor.
  }
}

async function handle(req: IncomingMessage, res: ServerResponse): Promise<void> {
  const path = (req.url ?? '/').split('?')[0]
  await drain(req)

  if (req.method === 'POST' && path === '/internal/menu/post-create') {
    const post = await createGamePost()
    sendJson(res, 200, {navigateTo: post.url})
    return
  }

  if (req.method === 'POST' && path === '/internal/on-app-install') {
    await createGamePost()
    sendJson(res, 200, {})
    return
  }

  if (req.method === 'GET' && path === '/api/health') {
    sendJson(res, 200, {ok: true})
    return
  }

  sendJson(res, 404, {error: 'Bulunamadı'})
}

const server = createServer((req, res) => {
  handle(req, res).catch((err: unknown) => {
    console.error('İstek hatası:', err)
    const message = err instanceof Error ? err.message : String(err)
    if (req.url?.startsWith('/internal/menu/')) {
      sendJson(res, 200, {showToast: `Gönderi oluşturulamadı: ${message}`})
    } else {
      sendJson(res, 500, {error: message})
    }
  })
})

server.on('error', (err) => console.error('Sunucu hatası:', err))
server.listen(getServerPort())
