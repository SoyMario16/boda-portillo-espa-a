import type { APIRoute } from 'astro'

export const GET: APIRoute = () => {
  const sampleRate = 8000
  const samples = 5600
  const pcmSize = samples * 2
  const wav = new Uint8Array(44 + pcmSize)
  const fields = new DataView(wav.buffer)
  const encoder = new TextEncoder()
  wav.set(encoder.encode('RIFF'), 0)
  fields.setUint32(4, 36 + pcmSize, true)
  wav.set(encoder.encode('WAVEfmt '), 8)
  fields.setUint32(16, 16, true)
  fields.setUint16(20, 1, true)
  fields.setUint16(22, 1, true)
  fields.setUint32(24, sampleRate, true)
  fields.setUint32(28, sampleRate * 2, true)
  fields.setUint16(32, 2, true)
  fields.setUint16(34, 16, true)
  wav.set(encoder.encode('data'), 36)
  fields.setUint32(40, pcmSize, true)
  for (let sample = 0; sample < samples; sample++) {
    const fade = Math.sin(Math.PI * sample / samples) ** 2
    const wave = Math.sin(2 * Math.PI * 440 * sample / sampleRate)
    fields.setInt16(44 + sample * 2, Math.round(1200 * fade * wave), true)
  }
  return new Response(wav, { headers: { 'Content-Type': 'audio/wav', 'Cache-Control': 'no-store' } })
}
