import React from "react";

const IntroOverlay = () => {
  return (
    <>
      <div className='intro-overlay'>
        <div className='intro-brand' aria-hidden='true'>
          <span>VELORA</span>
          <p>Maison de beleza sensorial</p>
          <div className='intro-progress'>
            <i></i>
          </div>
        </div>
        <div className='top'>
          <div className='overlay-top'></div>
          <div className='overlay-top'></div>
          <div className='overlay-top'></div>
        </div>
        <div className='bottom'>
          <div className='overlay-bottom'></div>
          <div className='overlay-bottom'></div>
          <div className='overlay-bottom'></div>
        </div>
      </div>
    </>
  );
};

export default IntroOverlay;
