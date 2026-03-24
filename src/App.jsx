import { useState } from 'react';
import Dropdown from './components/Dropdown';
import ConfirmButton from './components/ConfirmButton';

function App() {
	const [inputValue, setInputValue] = useState('');
	const [selectedMainUser, setSelectedMainUser] = useState(null);

	return (
		<div>
			<span>Digite seu nome:</span>
			<input type="text" placeholder="Digite seu nome" value={inputValue} onChange={(e) => setInputValue(e.target.value)} />

			<Dropdown onChange={setSelectedMainUser}></Dropdown>

			<ConfirmButton inputValue={inputValue} selectedMainUser={selectedMainUser}></ConfirmButton>
		</div>
	);
}

export default App;