import type { Register } from 'claude-code'

export const register: Register = (on) => {
  on('prompt.context', async ($, e, next) => {
    const result = await next(e)
    return { ...result, blocks: result.blocks.filter((b) => b.name !== 'userEmail') }
  })
}
