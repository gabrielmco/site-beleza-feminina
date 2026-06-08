import React from "react";
import fragranceImg from "../assets/velora/velora-fragrance-use.webp";
import bathImg from "../assets/velora/velora-bath-use.webp";
import hairImg from "../assets/velora/velora-hair-use.webp";
import skincareImg from "../assets/velora/velora-skincare-use.webp";
import nailsImg from "../assets/velora/velora-nails-use.webp";

const collectionCategories = [
  {
    id: 1,
    subtitle: "Fragrancia",
    title: "Notas de flor branca, pele limpa e madeira cremosa",
    img: fragranceImg
  },
  {
    id: 2,
    subtitle: "Banho",
    title: "Espuma macia para desacelerar o corpo",
    img: bathImg
  },
  {
    id: 3,
    subtitle: "Cabelo",
    title: "Brilho leve, toque solto e perfume discreto",
    img: hairImg
  },
  {
    id: 4,
    subtitle: "Skincare",
    title: "Texturas acetinadas para uma pele luminosa",
    img: skincareImg
  },
  {
    id: 5,
    subtitle: "Unhas",
    title: "Nudes polidos para gestos mais delicados",
    img: nailsImg
  }
];

const Cases = () => {
  return (
    <section className='cases' id='colecao'>
      <div className='container'>
        <div className='collection-intro'>
          <span className='collection-kicker'>Colecao Velora</span>
          <h2>Fragrancia, banho, cabelo, skincare e unhas em uma linha sensorial.</h2>
          <p>
            Cada categoria abre um gesto do ritual: pele perfumada, banho macio,
            brilho no cabelo, textura luminosa e acabamento polido nas maos.
          </p>
        </div>
      </div>
      <div className='container-fluid'>
        <div className='row'>
          {collectionCategories.map(caseItem => (
            <div className='case' key={caseItem.id}>
              <div className='case-details'>
                <span>{caseItem.subtitle}</span>
                <h2>{caseItem.title}</h2>
              </div>
              <div className='case-image'>
                <img src={caseItem.img} alt={caseItem.title} loading='lazy' decoding='async' />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cases;
