function ConfirmButton( {inputValue, selectedMainUser} ) {
    var count = 0;

    function FinalizarCadastro() {
        
        if (!inputValue) {
            console.log("inputValue")
            return;
        }

        const data = {
            nome: inputValue
        }

        fetch('http://localhost:8080/usuarios', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json; charset=UTF-8'
            },
            body: JSON.stringify(data)
        });
    }

    return (
        <button type="submit" onClick={FinalizarCadastro}>Confirmar</button>
    );

}

export default ConfirmButton;