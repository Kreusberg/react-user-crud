import { useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom'
import Dropdown from './components/Dropdown';
import ConfirmButton from './components/ConfirmButton';
import GetAllUsers from './pages/GetAllUser';

function App() {
	const navigate = useNavigate();

	const [inputValue, setInputValue] = useState('');
	const [selectedMainUser, setSelectedMainUser] = useState(null);

	function handleOption(value) {
		switch (value) {
			case "1":
				navigate('/users/all');
				break;

				case "2":
				navigate('/users/');
				break;
		}
	}

	return (
		<div>
			<h6>Users Crud</h6>

			<Routes>
				<Route path="/" element={
					<>
						<select onChange={(e) => handleOption(e.target.value)}>
							<option value={null}>Choose of of the options</option>
							<option value={1}>Get all users</option>
							<option value={2}>Get a user by ID</option>
							<option value={3}>Update user</option>
							<option value={4}>Delete user</option>
							<option value={5}>Set a main user</option>
						</select>
					</>
				}>
				</Route>

				<Route path="/users/all" element={<GetAllUsers />}></Route>
			</Routes>

			{/* <span>Type your name:</span>
			<input type="text" placeholder="Digite seu nome" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />

			<Dropdown onChange={setSelectedMainUser}></Dropdown>

			<ConfirmButton inputValue={inputValue} selectedMainUser={selectedMainUser}></ConfirmButton> */}
		</div>
	);
}

export default App;