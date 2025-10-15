import React from 'react';
import DisplayValue from './Funprops';
import DisplayValue1 from './Classprops';
import './App.css';

function App() {
  return (
    <div >
      <h1>Student Details</h1>
      <DisplayValue name="John Doe" roll="12345" branch="CSE" />
      <DisplayValue1 name="alice" roll="501" branch="EEE"/>

    </div>
  );
}

export default App;
