import { useState } from 'react';
import './App.css';

function App() {
  const [systemPin, setSystemPin] = useState('1234567890');
  const [input, setInput] = useState('');
  const [statusMsg, setStatusMsg] = useState('ENTER CODE');
  const [mode, setMode] = useState('NORMAL');

  const handleDigit = (digit) => {
    setInput((prev) => prev + digit);
  };

  const handleReset = () => {
    setInput('');
    setStatusMsg('ENTER CODE');
    setMode('NORMAL');
  };

  const handleName = () => {
    setInput('');
    setStatusMsg('LANCE KYLE MUSNGI');
    setMode('NORMAL');
  };

  const handleSubj = () => {
    setInput('');
    setStatusMsg('C-PEITEL3');
    setMode('NORMAL');
  };

  const handlePinBtn = () => {
    setInput('');
    setStatusMsg('ENTER CURRENT CODE');
    setMode('PIN_CHANGE_AUTH');
  };

  const handleEnter = () => {
    if (!input) {
      setStatusMsg('INVALID CODE');
      return;
    }

    if (mode === 'NORMAL') {
      if (input === systemPin) {
        setStatusMsg('OPEN');
      } else {
        setStatusMsg('LOCKED');
      }
      setMode('NORMAL');
    } else if (mode === 'PIN_CHANGE_AUTH') {
      if (input === systemPin) {
        setStatusMsg('ENTER NEW CODE');
        setMode('PIN_CHANGE_NEW');
      } else {
        setStatusMsg('INVALID CODE');
      }
    } else if (mode === 'PIN_CHANGE_NEW') {
      if (input.length >= 8) {
        setSystemPin(input);
        setStatusMsg('CHANGE CODE SUCCESSFUL');
        setMode('NORMAL');
      } else {
        setStatusMsg('CODE SHOULD BE 8 DIGITS');
      }
    }
    
    setInput('');
  };

  const displayText = input !== '' ? input : statusMsg;

  return (
    <div className="app-container">
      <div className="keypad">
        <div className="display">
          {displayText}
        </div>
        
        <div className="keys">
          <button onClick={() => handleDigit('7')}>7</button>
          <button onClick={() => handleDigit('8')}>8</button>
          <button onClick={() => handleDigit('9')}>9</button>
          
          <button onClick={() => handleDigit('4')}>4</button>
          <button onClick={() => handleDigit('5')}>5</button>
          <button onClick={() => handleDigit('6')}>6</button>
          
          <button onClick={() => handleDigit('1')}>1</button>
          <button onClick={() => handleDigit('2')}>2</button>
          <button onClick={() => handleDigit('3')}>3</button>
          
          <button onClick={handleReset}>RESET</button>
          <button onClick={() => handleDigit('0')}>0</button>
          <button onClick={handleEnter}>ENTER</button>
          
          <button onClick={handleName}>NAME</button>
          <button onClick={handleSubj}>SUBJ</button>
          <button onClick={handlePinBtn}>PIN</button>
        </div>
      </div>
    </div>
  );
}

export default App;