import Layout from '../components/layout';

const numero = Math.random(); // gerado na build

export default function Estatico() {
  return (
    <Layout titulo="Conteúdo Estático">
      <div>{numero}</div>
    </Layout>
  )
}
