enum Operaciones {
    ROTAR_DERECHA,
    ROTAR_IZQUIERDA,
    ESPEJO_HORIZONTAL,
    ESPEJO_VERTICAL,
    TRANSPONER,
}

const matriz = [
    ["A", "B", "C"],
    ["D", "E", "F"],
    ["G", "H", "I"],
];

const ver = (matriz: string[][]) => {
    for (let i = 0; i < matriz.length; i++) {
        console.log(matriz[i]);
    }
};

const mostrarMatriz = (matriz: string[][], operaciones: Operaciones[]) => {
    let m = matriz;
    let n = m.length;
    console.log("matriz");
    for (let i = 0; i < n; i++) {
        console.log(m[i]);
    }

    let nueva: string[][] = Array.from({ length: n }, () => Array(n).fill(0));

    if (operaciones.includes(Operaciones.ROTAR_DERECHA)) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                nueva[j][n - 1 - i] = m[i][j];
            }
        }
        m = nueva;
    }

    if (operaciones.includes(Operaciones.ROTAR_IZQUIERDA)) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                nueva[n - 1 - j][i] = m[i][j];
            }
        }
        m = nueva;
    }

    if (operaciones.includes(Operaciones.ESPEJO_VERTICAL)) {
        for (let i = 0; i < n; i++) {
            nueva[i]?.reverse();
        }
        nueva = m;
    }

    if (operaciones.includes(Operaciones.ESPEJO_HORIZONTAL)) {
        for (let i = 0; i < n; i++) {
            nueva.reverse();
        }
        nueva = m;
    }

    if (operaciones.includes(Operaciones.TRANSPONER)) {
        for (let i = 0; i < n; i++) {
            for (let j = 0; j < n; j++) {
                nueva[i][j] = m[i][j];
            }
        }
    }

    console.log(m);
};

mostrarMatriz(matriz, [Operaciones.ROTAR_DERECHA, Operaciones.ESPEJO_VERTICAL]);
