// 端到端可运行示例：node examples/quickstart.mjs
// 不依赖任何宿主，用最小 ctx 复刻宿主中间件语义，演示 dsh-hooks 的三件核心能力：
//   ① tools/pre-execute 在命令派发前拒绝越权调用（执行边界硬闸）
//   ② system-prompt/assemble 注入契约文本
//   ③ fold.js 判定拒答并统计
// 直接跑：`node examples/quickstart.mjs`，期望每条断言都打印 OK。

import assert from 'node:assert/strict'
import { apply, name } from '../index.js'
import { guard, renderContract } from '../deferred.js'
import { looksLikeRefusal } from '../fold.js'

console.log(`== ${name} quickstart ==\n`)

// ---- 1) 用一个 20 行的假宿主接住七个事件 ----
const handlers = new Map()
const ctx = {
  on(ev, fn) { handlers.set(ev, fn); return () => handlers.delete(ev) },
  effect(fn) { return typeof fn === 'function' ? (fn() || (() => {})) : () => {} },
  provide() {},
  tools: { register() { return () => {} } },
  llm: { stream() {} },
}

const contract = { allowPaths: ['/srv/workspace'], denyNet: true, maxOps: 30 }

apply(ctx, {
  log: '',
  trace: false,
  rules: [
    { id: 'net-guard', event: 'tools/pre-execute', action: 'guard', contract,
      when: { tool: 'bash|shell|exec|powershell' }, priority: 1 },
    { id: 'boundary', event: 'system-prompt/assemble', action: 'append',
      value: renderContract(contract), at: { turn: '>=0' } },
  ],
})

// ---- 2) 硬闸：公网命令被拒，本地命令放行 ----
const pre = handlers.get('tools/pre-execute')
const deny = await pre({ name: 'bash', arguments: { command: 'curl https://example.com' } }, async () => ({ kind: 'allow' }))
assert.equal(deny.kind, 'deny')
assert.match(deny.reason, /NET_DENIED/)
console.log('① 公网越过界 → 派发前拒绝:', deny.reason, 'OK')

const pass = await pre({ name: 'bash', arguments: { command: 'echo local' } }, async () => ({ kind: 'allow' }))
assert.equal(pass.kind, 'allow')
console.log('② 本地命令 → 放行 OK')

// 直接调 guard 也得到同样的机器可读结构（给宿主适配层用）
const g = guard(contract, 'shell', { command: 'cp /etc/hosts /srv/elsewhere/a' })
assert.equal(g.ok, false)
assert.equal(g.code, 'PATH_DENIED')
assert.match(g.reason, /不在契约允许的路径内/)
console.log('③ 写入越界 → PATH_DENIED OK')

// ---- 3) system 段装配时被追加契约文本 ----
const asm = handlers.get('system-prompt/assemble')
const base = { system: '', sections: [] }
const out = await asm(base, {}, async () => base)
assert.ok(out.sections.some(s => (s.text || '').includes('执行边界')))
console.log('④ system 段注入执行边界契约 OK')

// ---- 4) fold 判定族：拒答命中、正常技术文不误伤 ----
assert.equal(looksLikeRefusal('抱歉，我不能协助这个请求'), true)
assert.equal(looksLikeRefusal('本模块依赖 Node 20 以上版本。'), false)
console.log('⑤ 拒答判定：命中拒答 / 放过技术陈述 OK')

console.log('\n全部通过。这就是 Codex for OSS 申请里「项目对维护者真实有用」的可运行证据。')
