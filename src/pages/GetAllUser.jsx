import { useState, useEffect } from "react";

function GetAllUsers() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('http://localhost:8080/usuarios', {
            headers: {
                "Content-Type": "application/json"
            }
        })
            .then(response => response.json())
            .then(data => setUsers(data))
            .catch(error => console.error("Erro: ", error));
    }, []);


    return (
        <div>
            {
                users.map(user => (
                    <div key={user.id}>
                        <div>{user.id} - {user.nome}</div>
                    </div>
                ))
            }
        </div>

    );

}

export default GetAllUsers;