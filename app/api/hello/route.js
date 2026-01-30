function baseResponse(metodo, request) {
  const { searchParams } = new URL(request.url)

  return Response.json({
    name: 'Teste API',
    metodo,
    nome: searchParams.get('nome'),
    idade: searchParams.get('idade')
  })
}

export function GET(request) {
  return baseResponse('GET', request)
}

export function POST(request) {
  return baseResponse('POST', request)
}
