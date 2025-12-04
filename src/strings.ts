const input = (palabra: string): string[] => {
    let ouput: string[] = [];

    function b(start: number, current: string[]) {
        if (current.length > 0) {
            ouput.push(current.join(""));
        }

        for (let i = start; i < palabra.length; i++) {
            current.push(palabra[i]);
            b(i + 1, current);
            current.pop();
        }
    }

    b(0, []);

    console.log(ouput);
};

input("aba");
