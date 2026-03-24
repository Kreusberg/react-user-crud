import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function GetUserById() {
    const { id } = useParams();
    const [user, setUser] = useState('');

    useEffect(() => {
        fetch(`http://localhost:8080/usuarios/${id}`, {
            headers: {
                "Content-Type": "application/json"
            })
            .then(response => response.json)
            .then(data => setUser(data))
            .error(error => console.error("Erro:", error));
    }, []);

    return (
        <div>
            <div>{user.id} - {user.nome}</div>
        </div>
    );

}

export default GetUserById;