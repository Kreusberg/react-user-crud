import { useEffect, useState } from "react";

function Dropdown( {onChange} ) {
    const [opcoes, setOpcoes] = useState([]); // dentro dos parêntes vai o valor padrão, nesse caso, um array vazio.

    useEffect(() => {
        fetch('http://localhost:8080/usuarios', {
            headers: {
                "Content-Type": "application/json"
            }
        })
        .then(response => response.json())
        .then(data => setOpcoes(data))
        .catch(error => console.error("Erro: ", error));
    }, []);

    return (

        <div>
            <span>Digite o nome do cliente principal</span>

            <select onChange={(e) => onChange(e.target.value)}>
                <option value="" >Select the main user</option>

                {opcoes.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.nome}
                    </option>
                ))}
            </select>
        </div>

    );
}

export default Dropdown;