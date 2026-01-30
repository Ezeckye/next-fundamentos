function handlerGet() {
  return Response.json(
    {
      id: 3,
      nome: 'Maria',
      email: 'maria@email.com'
    },
    { status: 200 }
  )
}

export function GET() {
  return handlerGet()
}
