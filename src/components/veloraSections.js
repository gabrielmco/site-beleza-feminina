import React from "react";
import { RightArrow } from "./icons";
import heroImg from "../assets/velora/velora-editorial-hero-v2.webp";
import ritualImg from "../assets/velora/velora-ritual.webp";
import bathImg from "../assets/velora/velora-bath-use.webp";
import hairImg from "../assets/velora/velora-hair-use.webp";
import skincareImg from "../assets/velora/velora-skincare-use.webp";
import nailsImg from "../assets/velora/velora-nails-use.webp";

const ritualSteps = [
  {
    number: "01",
    title: "Despertar",
    text: "Fragrancia clara, banho morno e a primeira camada de perfume na pele."
  },
  {
    number: "02",
    title: "Tratar",
    text: "Creme, oleo e textura acetinada para devolver brilho sem pressa."
  },
  {
    number: "03",
    title: "Finalizar",
    text: "Cabelo solto, unhas polidas e um rastro macio que permanece perto."
  }
];

const textureNotes = [
  "Espuma cremosa",
  "Vidro fosco",
  "Flor branca",
  "Madeira suave",
  "Nude rosado"
];

const testimonials = [
  {
    tone: "Pele dourada",
    quote: "O creme some na pele e deixa um brilho bonito, sem sensacao pesada.",
    name: "Marina"
  },
  {
    tone: "Cabelo castanho",
    quote: "O perfume fica perto, como roupa limpa depois de um banho demorado.",
    name: "Bianca"
  },
  {
    tone: "Unhas nude",
    quote: "A linha tem um jeito calmo. Tudo parece pensado para o fim do dia.",
    name: "Livia"
  },
  {
    tone: "Toque acetinado",
    quote: "Uso no pulso, no cabelo e na bancada. O ritual inteiro ficou mais bonito.",
    name: "Helena"
  },
  {
    tone: "Banho macio",
    quote: "A espuma e delicada, o cheiro nao invade, acompanha.",
    name: "Camila"
  }
];

const VeloraSections = () => {
  const carouselSets = [0, 1];

  return (
    <>
      <section className='velora-section velora-ritual velora-reveal' id='ritual'>
        <div className='container'>
          <div className='velora-section-grid'>
            <div className='velora-section-copy'>
              <span className='velora-kicker'>Ritual diario</span>
              <h2>Um cuidado que comeca no toque e termina no perfume.</h2>
              <p>
                A colecao Velora foi pensada como uma sequencia simples:
                limpar, tratar, perfumar e polir. Produtos de beleza para dias
                comuns, com acabamento de ocasiao especial.
              </p>
            </div>
            <div className='velora-image-shell'>
              <img src={ritualImg} alt='Produtos Velora em uma rotina de autocuidado' loading='lazy' decoding='async' />
            </div>
          </div>
          <div className='ritual-steps'>
            {ritualSteps.map(step => (
              <article className='ritual-step velora-reveal' key={step.number}>
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className='velora-section velora-textures velora-reveal' id='texturas'>
        <div className='container'>
          <div className='textures-layout'>
            <div className='textures-panel'>
              <span className='velora-kicker'>Texturas</span>
              <h2>Formula visual, sensacao limpa, acabamento luminoso.</h2>
              <p>
                A linguagem da marca combina superficies acetinadas, brilho
                contido e aromas que nao disputam espaco com voce.
              </p>
              <div className='texture-tags'>
                {textureNotes.map(note => (
                  <span key={note}>{note}</span>
                ))}
              </div>
            </div>
            <div className='textures-image'>
              <img src={skincareImg} alt='Creme Velora aplicado em uma rotina de skincare' loading='lazy' decoding='async' />
            </div>
          </div>
        </div>
      </section>

      <section className='velora-section velora-manifesto velora-reveal' id='manifesto'>
        <div className='container'>
          <div className='manifesto-copy'>
            <span className='velora-kicker'>Manifesto</span>
            <h2>
              Beleza nao precisa gritar. Ela pode ficar perto, iluminar pouco a
              pouco e acompanhar o seu ritmo.
            </h2>
            <p>
              Velora nasce para mulheres que gostam de detalhe: o frasco na
              bancada, a textura antes de dormir, o perfume no pulso, o esmalte
              que parece ter sido escolhido com calma.
            </p>
          </div>
        </div>
      </section>

      <section className='velora-section velora-gallery velora-reveal'>
        <div className='container'>
          <div className='gallery-heading'>
            <span className='velora-kicker'>Galeria editorial</span>
            <h2>A colecao em tres gestos.</h2>
          </div>
          <div className='gallery-grid'>
            <img src={heroImg} alt='Linha completa Velora' loading='lazy' decoding='async' />
            <img src={hairImg} alt='Cabelo em rotina Velora' loading='lazy' decoding='async' />
            <img src={bathImg} alt='Banho sensorial Velora' loading='lazy' decoding='async' />
            <img src={nailsImg} alt='Unhas nude com esmalte Velora' loading='lazy' decoding='async' />
          </div>
        </div>
      </section>

      <section className='velora-section velora-testimonials velora-reveal'>
        <div className='container'>
          <div className='testimonials-heading'>
            <span className='velora-kicker'>Vozes Velora</span>
            <h2>Mulheres descrevem a colecao pelo toque, pelo brilho e pelo rastro.</h2>
          </div>
        </div>
        <div className='testimonial-marquee' aria-label='Depoimentos sobre Velora'>
          <div className='testimonial-track'>
            {carouselSets.map(setIndex => (
              <div className='testimonial-set' aria-hidden={setIndex === 1 ? "true" : undefined} key={setIndex}>
                {testimonials.map(item => (
                  <article className='testimonial-card' key={`${item.name}-${setIndex}`}>
                    <span>{item.tone}</span>
                    <p>{item.quote}</p>
                    <strong>{item.name}</strong>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className='velora-section velora-final velora-reveal'>
        <div className='container'>
          <div className='final-card'>
            <img className='final-card-media' src={heroImg} alt='' aria-hidden='true' loading='lazy' decoding='async' />
            <div className='final-card-content'>
              <span className='velora-kicker'>Velora</span>
              <h2>Escolha o ritual que combina com o seu dia.</h2>
              <a href='#colecao'>
                Explorar colecao <RightArrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className='velora-footer'>
        <div className='container'>
          <div className='footer-grid'>
            <div className='footer-brand'>
              <strong>VELORA</strong>
              <p>Beleza sensorial para pele, banho, cabelo e gestos de todos os dias.</p>
            </div>
            <nav className='footer-links' aria-label='Rodape Velora'>
              <span>Explorar</span>
              <a href='#inicio'>Inicio</a>
              <a href='#colecao'>Colecao</a>
              <a href='#ritual'>Ritual</a>
              <a href='#texturas'>Texturas</a>
            </nav>
            <div className='footer-social'>
              <span>Social</span>
              <a href='https://www.instagram.com/' target='_blank' rel='noreferrer'>Instagram</a>
              <a href='https://www.pinterest.com/' target='_blank' rel='noreferrer'>Pinterest</a>
              <a href='https://www.tiktok.com/' target='_blank' rel='noreferrer'>TikTok</a>
            </div>
            <div className='footer-contact'>
              <span>Atelier</span>
              <a href='mailto:atelier@velora.com'>atelier@velora.com</a>
              <small>Maison ficticia. Conceito editorial.</small>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default VeloraSections;
