import { describe, expect, it, vi } from 'vitest'

const getServerFnById = vi.fn()

vi.mock('../src/getServerFnById', () => ({
  getServerFnById: (...args: Array<unknown>) => getServerFnById(...args),
}))

import { handleServerAction } from '../src/server-functions-handler'

describe('handleServerAction', () => {
  it('returns a 404 when the server function id is not in the manifest', async () => {
    getServerFnById.mockImplementation((id: string) => {
      throw new Error(`Server function info not found for ${id}`)
    })

    const response = await handleServerAction({
      request: new Request('https://example.com/_serverFn/does-not-exist'),
      context: {},
      serverFnId: 'does-not-exist',
    })

    expect(response).toBeInstanceOf(Response)
    expect(response.status).toBe(404)
  })

  it('rethrows resolver errors that are not "info not found"', async () => {
    getServerFnById.mockImplementation((id: string) => {
      throw new Error(`Server function module not resolved for ${id}`)
    })

    await expect(
      handleServerAction({
        request: new Request('https://example.com/_serverFn/broken'),
        context: {},
        serverFnId: 'broken',
      }),
    ).rejects.toThrow('Server function module not resolved')
  })
})
