export type DemoUser = { id: string; name: string; email: string; age: number }
export function demoStore(session: string, storage: Pick<Storage, 'getItem' | 'setItem'>) {
  const key = `authflow-demo-v2:${session}`
  const seed: DemoUser[] = [
    { id: 'sample-1', name: 'Marina Exemplo', email: 'marina@example.com', age: 26 },
    { id: 'sample-2', name: 'Pedro Exemplo', email: 'pedro@example.com', age: 32 },
    { id: 'sample-3', name: 'Ana Exemplo', email: 'ana@example.com', age: 24 },
  ]
  function read(): DemoUser[] {
    try { const value: unknown = JSON.parse(storage.getItem(key) ?? 'null'); if (Array.isArray(value) && value.every(u => u && typeof u.id === 'string' && typeof u.name === 'string' && typeof u.email === 'string' && Number.isInteger(u.age))) return value }
    catch { /* Fall back to fictional examples, never a remote collection. */ }
    return seed.map(user => ({ ...user }))
  }
  return {
    list: read,
    save(input: Record<string, unknown>, id?: string) {
      const users = read(), previous = users.find(user => user.id === id)
      if (id && !previous) throw new Error('Usuário não encontrado.')
      const name = String(input.name ?? previous?.name ?? '').trim(), email = String(input.email ?? previous?.email ?? '').trim().toLowerCase(), age = Number(input.age ?? previous?.age)
      if (name.length < 2 || name.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 120 || !Number.isInteger(age) || age < 1 || age > 120) throw new Error('Confira nome, e-mail e idade (1 a 120).')
      if (users.some(user => user.email === email && user.id !== id)) throw new Error('Este e-mail já existe na demonstração.')
      const user = { id: id ?? crypto.randomUUID(), name, email, age }
      storage.setItem(key, JSON.stringify(id ? users.map(old => old.id === id ? user : old) : [...users, user]))
      return user
    },
    remove(id: string) { const users = read(); if (!users.some(user => user.id === id)) throw new Error('Usuário não encontrado.'); storage.setItem(key, JSON.stringify(users.filter(user => user.id !== id))) },
  }
}
