import { useState } from 'react';
import logo from './assets/bridgeez.png'
import DeathandDawn from './assets/DeathandDawn.png';
import Puppy from './assets/Puppy.png';
import Wrath from './assets/Wrath.png';
import Lovers from './assets/Lovers.png';
import Friends from './assets/Friends.png';
import Rest from './assets/Rest.png';
import Family from './assets/Family.png';
import Cat from './assets/Cat.png';
import art1 from './assets/art1.png';
import art2 from './assets/art2.png'
import art3 from './assets/art3.png';
import art4 from './assets/art4.png'
import icon1 from './assets/icon1.webp'
import icon2 from './assets/icon2.webp'
import icon3 from './assets/icon3.webp'
import icon4 from './assets/icon4.webp'
import icon5 from './assets/icon5.webp'
import icon6 from './assets/icon6.webp'
import icon7 from './assets/icon7.webp'
import icon8 from './assets/icon8.webp'
import icon9 from './assets/icon9.webp'
import icon10 from './assets/icon10.webp'
import icon11 from './assets/icon11.webp'
import icon12 from './assets/icon12.webp'
import icon13 from './assets/icon13.webp'
import sprite1 from './assets/sprite1.png'
import sprite2 from './assets/sprite2.png'
import sprite3 from './assets/sprite3.png'
import sprite4 from './assets/sprite4.png'
import cityroad1 from './assets/cityroad1.png'
import cityroad2 from './assets/cityroad2.png'
import death from './assets/death.gif'
import tala from './assets/tala.gif'
import './App.css';

function App() {
  const [enlargedImage, setEnlargedImage] = useState(null);

  const handleImageClick = (image) => {
    setEnlargedImage(image);
  };

  const handleOverlayClick = () => {
    setEnlargedImage(null);
  };

  return (
    <>
      <div className='part1'>
        <img src={logo} className='logo' alt="Logo" />
        <h1>BRIDGEEZ</h1>
        <h2>Artist, Developer, Freelancer</h2>
        <h3>Explore my art, one pixel at a time.</h3>
      </div>

      <h1 className='showcase-text'>ART SHOWCASE</h1>

      <div className='part2'>
        <h2>Illustrations</h2>
        <div className='art-grid'>
          {[DeathandDawn, Puppy, Wrath, Lovers, Friends, Rest, Family, Cat].map((image, index) => (
            <img
              key={index}
              src={image}
              className='wallpaper'
              onClick={() => handleImageClick(image)}
              alt={`Illustration ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className='part3'>
        <h2>Expressing through art</h2>
        <div className='art-row'>
          {[art1, art2, art3, art4].map((image, index) => (
            <img key={index} src={image} className='portrait' onClick={() => handleImageClick(image)} alt={`Portrait ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      <div className='part4'>
        <h2>Icons, sprites, assets</h2>
        <div className='icons'>
          {[icon1, icon2, icon3, icon4, icon5, icon6, icon7, icon8, icon9, icon10, icon11, icon12, icon13].map((image, index) => (
            <img key={index} src={image} className='icon' onClick={() => handleImageClick(image)} alt={`Icon ${index + 1}`}/>
          ))}
        </div>
        <div className='sprites'>
        {[sprite1, sprite2, sprite3, sprite4].map((image, index) => (
            <img key={index} src={image} className='sprite' onClick={() => handleImageClick(image)} alt={`Sprite ${index + 1}`}/>
          ))}
        </div>
        <div className='assets'>
        {[cityroad1, cityroad2].map((image, index) => (
            <img key={index} src={image} className='asset' onClick={() => handleImageClick(image)} alt={`Asset ${index + 1}`}/>
          ))}
        </div>
      </div>

      <div className='part5'>
        <h2>Well? At least commission me. Won't you?</h2>
        <img src={death} className='death-gif'></img>
        <div className='aboutme'>
          <img src={tala} className='tala-gif'></img>
          <div className='text'>
            <h3>ABOUT ME</h3>
            <p>I developed this website to showcase my art (and to hopefully convince you to commission me). </p>
          </div>
        </div>
      </div>

      {enlargedImage && (
        <div
          onClick={handleOverlayClick}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            cursor: 'zoom-out',
          }}
        >
          <img
            src={enlargedImage}
            alt="Enlarged"
            style={{
              maxWidth: '90%',
              maxHeight: '90%',
            }}
          />
        </div>
      )}
    </>
  );
}

export default App;
