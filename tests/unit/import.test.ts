import { expect, it } from 'vitest'
import { markDuplicates, readFamilies } from '../../src/schemas/import'
import { deliveryCsv } from '../../src/components/admin/delivery'

it('prepara un CSV general con una fila por grupo, incluso para homónimos', () => {
  const rows = ['uno', 'dos'].map((key, i) => ({
    name: 'Familia Peña, López', passes: i + 1, url: 'https://example.test/' + key, internal: 'privado',
  }))
  expect(deliveryCsv(rows, true).split('\r\n')).toEqual([
    '\uFEFFInvitado o grupo,Pases,Enlace de invitación',
    '"Familia Peña, López",1,"https://example.test/uno"',
    '"Familia Peña, López",2,"https://example.test/dos"',
  ])
})

const csv = (text: string) => readFamilies({ csv: '\uFEFFdisplay_name,reserved_passes\r\n' + text })

it('respeta UTF-8, comillas y comas, marca coincidencias sin fusionar', () => {
  const data = csv('"Familia ""A"", Díaz",3\r\nPeña,1\r\nPENA,2\r\n')
  expect(data.errors).toEqual([])
  expect(data.rows[0]).toEqual({ name: 'Familia "A", Díaz', passes: 3 })
  expect(markDuplicates(data.rows, [{ name: 'familia "a", DIAZ' }]).map(r => r.duplicate)).toEqual([true,true,true])
})

it('rechaza el lote completo con errores por fila y valida el alta individual', () => {
  for (const bad of ['A,0','B,1.2','C,1e2','D,-1','E,2147483648',' ,1','X,2,3','"Y,2','\u0000Z,2']) {
    const data = csv('Grupo,2\n' + bad)
    expect(data.rows).toEqual([])
    expect(data.errors[0]).toContain('Fila 3')
  }
  expect(csv('A,1\n'.repeat(501)).errors.length).toBeGreaterThan(0)
  expect(readFamilies({ csv: 'nombre,pases\nGrupo,1' }).rows).toEqual([])
  expect(readFamilies({ name: ' Grupo ', passes: '3' }).rows).toEqual([{ name: 'Grupo', passes: 3 }])
})

it('protege el CSV de entrega frente a fórmulas y escapa las comillas', () => {
  const output = deliveryCsv([{ name: '=SUM("x",1)', passes: 1, url: 'https://example.test/' }])
  expect(output).toContain('"\u0027=SUM(""x"",1)",1,"https://example.test/"')
})

it('conserva una fila por familia y neutraliza fórmulas en la entrega general', () => {
  const url = 'https://example.test/'
  const csv = deliveryCsv(['\t\u200b＝1', '\r\n@grupo', '+1', '-1'].map(name => ({ name, passes: 2, url })), true)
  const [header, ...rows] = csv.split('\r\n')
  expect(header).toBe('\uFEFFInvitado o grupo,Pases,Enlace de invitación')
  expect(rows).toEqual(['＝1', '@grupo', '+1', '-1'].map(name => `"'${name}",2,"${url}"`))
})
