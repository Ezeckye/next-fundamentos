'use client';

import Layout from "../../../components/layout";
import { useParams } from "next/navigation";

export default function ClienteProCodigo() {
    const params = useParams();
    const codigo = params.codigo;
    const filial = params.filial;

    return (
        <Layout titulo="Navegação Dinâmica">
            <h1>Cliente {codigo}</h1>
            <h2>Filial: {filial}</h2>
        </Layout>
    );
}
