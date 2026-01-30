import styles from './estiloso.module.css'
import Layout from '../components/layout'
import Link from 'next/link'

export default function Estiloso() {
    return (
        <Layout titulo="Exemplo de CSS Modularizado">
            <div className={styles.roxo}>
                <h1>Estilo Usando CSS Módulos</h1>
            </div>
        </Layout>
    )
}