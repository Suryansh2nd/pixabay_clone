import React from 'react'
import PixabayContext from '../context/PixabayContext.jsx'
import { useContext } from 'react'


const Navbar = () => {
    const { fetchImageByCategory , setQuery } = useContext(PixabayContext);
  return (
   <>
    <div className="searchbar" style={{display: 'flex', justifyContent: 'center', margin: '20px 0', width: '60%  ', borderRadius: '1px', padding: '10px' , marginLeft: 'auto', marginRight: 'auto', fontWeight: 'bold', backgroundColor: 'rgba(255, 0, 204, 0.47)' , color: 'black' , background: 'linear-gradient(90deg, rgb(255, 0, 119) 0%, rgba(255, 0, 238, 0.47) 100%)' }}>
      <input type="text" onChange={(e) => setQuery(e.target.value)} class="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"></input>
    </div>
   
    <div className='container text-center'>
         
         <button type='button' className='btn btn-travel mx-3' style={{backgroundColor: 'rgb(255, 0, 166)' , fontWeight: 'bold'}} onClick={() => fetchImageByCategory('travel')}>
            Travel
         </button>
         <button type='button' className='btn btn-computer mx-3' style={{backgroundColor: 'rgb(255, 4, 205)' , fontWeight: 'bold'}} onClick={() => fetchImageByCategory('computer')}>
            Computer
         </button>
         <button type='button' className='btn btn-nature mx-3' style={{backgroundColor: 'rgb(255, 0, 140)' , fontWeight: 'bold'}} onClick={() => fetchImageByCategory('nature')}>
            Nature
         </button>
         <button type='button' className='btn btn-food mx-3' style={{backgroundColor: 'rgb(255, 0, 208)' , fontWeight: 'bold'}} onClick={() => fetchImageByCategory('food')}>
            Food
         </button>
         <button type='button' className='btn btn-building mx-3' style={{backgroundColor: 'rgb(255, 0, 132)' , fontWeight: 'bold'}} onClick={() => fetchImageByCategory('building')}>
            Building 
         </button>
         <button type='button' className='btn btn-sports mx-3' style={{backgroundColor: 'rgb(255, 0, 170)', fontWeight: 'bold'}} onClick={() => fetchImageByCategory('sports')}>
            Sports
         </button>
         <button type='button' className='btn btn-transportation mx-3' style={{backgroundColor: 'rgb(255, 0, 111)', fontWeight: 'bold'}} onClick={() => fetchImageByCategory('transportation')}>
            Transportation
         </button>
        <button type='button' className='btn btn-music mx-3' style={{backgroundColor: 'rgb(255, 0, 208)', fontWeight: 'bold'}} onClick={() => fetchImageByCategory('music')}>
            Music
         </button>
      
    </div>
    </>
  )
}

export default Navbar
