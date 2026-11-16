// Render-verification probe for kaoinai.com.
// Exits 0 if the live site renders (tall page, sections present, no JS exceptions).
// Exits 1 on any failure, with a JSON summary on stdout.
// Usage: node verify-live.mjs [url]
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'

const url = process.argv[2] || 'https://kaoinai.com/'
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const browser = existsSync(CHROME) ? CHROME : EDGE
const port = 9400 + Math.floor(Math.random() * 400)
const sleep = ms => new Promise(r => setTimeout(r, ms))

const result = { url, checkedAt: new Date().toISOString(), ok: false }
let chrome, ws
try {
  chrome = spawn(browser, ['--headless=new', `--remote-debugging-port=${port}`, '--window-size=1440,900', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' })
  let target
  for (let i = 0; i < 40; i++) {
    try { const l = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json(); target = l.find(t => t.type === 'page'); if (target) break } catch {}
    await sleep(250)
  }
  if (!target) throw new Error('no CDP target')

  let id = 0; const pending = new Map()
  ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data)
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id) }
    else if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails
      ;(result.exceptions ||= []).push((d.exception?.description || d.text || '').slice(0, 300))
    }
  }
  const send = (me, p = {}) => new Promise(res => { const i = ++id; pending.set(i, res); ws.send(JSON.stringify({ id: i, method: me, params: p })) })
  const ev = async c => (await send('Runtime.evaluate', { expression: c, returnByValue: true }))?.result?.value

  await send('Page.enable'); await send('Runtime.enable')
  await send('Page.navigate', { url })
  let h = 0
  for (let i = 0; i < 20; i++) { await sleep(1000); h = await ev('document.documentElement.scrollHeight'); if (h > 5000) break }
  result.scrollHeight = h
  result.sections = await ev('document.querySelectorAll("section").length')
  result.title = await ev('document.title')
  result.exceptions = result.exceptions || []

  result.ok = h > 5000 && result.sections >= 5 && result.exceptions.length === 0
  if (!result.ok) {
    if (h <= 5000) result.reason = 'page too short (blank render?)'
    else if (result.sections < 5) result.reason = 'too few sections'
    else result.reason = 'JS exceptions'
  }
} catch (e) {
  result.reason = 'probe error: ' + (e.message || e)
} finally {
  try { ws?.close() } catch {}
  try { chrome?.kill() } catch {}
}
console.log(JSON.stringify(result))
process.exit(result.ok ? 0 : 1)
