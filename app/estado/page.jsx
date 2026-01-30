'use client';

import { useState } from 'react';
import Layout from '../components/layout';

export default function Estado() {
    const [numero, setNumero] = useState(0);

    function incrementar() {
        setNumero(numero + 1);
    }

    return (
        <Layout titulo="componente com estado">
            <span>{numero}</span>
            <button onClick={incrementar}>Incrementar</button>
        </Layout>
    );
}
