import Layout from '../components/layout'

export default function Jsx() {
    const titulo = <h1>JSX é um Conceito Concreto</h1>

    function subtitulo() {
        return <h2>{"muito legal!".toUpperCase()}</h2>
    }

    return (
        <Layout titulo="Entendendo JSX">
            <div>
                {titulo}
                {subtitulo()}
                <p>
                    {JSON.stringify({ nome: 'João', idade: 30 })}
                </p>
            </div>  
        </Layout>
    )
}