
import Layout from '../components/layout'
import Cabecalho from "../components/cabecalho"

export default function Exemplo() {
    return (
        <Layout titulo="Usando Componentes">
            <Cabecalho titulo="Next.js & React" />
            <Cabecalho titulo="Aprenda na pratica" />
        </Layout>
    )
}