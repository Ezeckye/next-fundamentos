export function GET(request) {
  const url = new URL(request.url)
  const pathname = url.pathname

  // pega o último segmento da URL
  const codigo = pathname.split('/').pop()

  return Response.json({
    id: codigo,
    nome: `Maria ${codigo}`,
    email: `maria${codigo}@email.com`
  })
}
