import React from "react";
import { RightArrow } from "./icons";
import heroImg from "../assets/velora/velora-editorial-hero-v2.webp";

const Banner = () => {
  return (
    <section className='main' id='inicio'>
      <div className='main-image' aria-hidden='true'>
        <img src={heroImg} alt='' loading='eager' decoding='async' fetchpriority='high' />
      </div>
      <div className='container'>
        <div className='row'>
          <p className='main-eyebrow'>Maison de beleza sensorial</p>
          <h2>
            <div className='line'>
              <span>Rituais que</span>
            </div>
            <div className='line'>
              <span>vestem a pele</span>
            </div>
            <div className='line'>
              <span>de calma.</span>
            </div>
          </h2>
          <p className='main-copy'>
            Velora cria fragrancias, banho, cabelo, pele e unhas para transformar
            cuidado diario em presenca.
          </p>
          <div className='btn-row'>
            <a href='#colecao'>
              Explorar colecao <RightArrow />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
