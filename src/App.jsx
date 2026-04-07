import React, { useContext } from 'react';
import './App.css';
import PixabayContext from './context/PixabayContext.jsx';
import Image from './components/Image.jsx';
import Navbar from './components/Navbar.jsx';

const App = () => {
  const { imageData } = useContext(PixabayContext);

  return (
    <div>
      {imageData && (
        <div>
          
          <Navbar />
          <Image />
        </div>
      )}
    </div>
  );
};

export default App;

