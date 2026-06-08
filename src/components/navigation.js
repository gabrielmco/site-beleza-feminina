import React from "react";

const Navigation = () => {
  return (
    <nav>
      <div className='container'>
        <div className='nav-columns'>
          <div className='nav-column'>
            <div className='nav-label'>Menu</div>
            <ul className='nav-links'>
              <li>
                <a href='#colecao'>Colecao</a>
              </li>
              <li>
                <a href='#ritual'>Ritual</a>
              </li>
              <li>
                <a href='#texturas'>Texturas</a>
              </li>
              <li>
                <a href='#manifesto'>Manifesto</a>
              </li>
            </ul>
          </div>
          <div className='nav-column'>
            <div className='nav-label'>Contato</div>
            <div className='nav-infos'>
              <ul className='nav-info'>
                <li className='nav-info-label'>Email</li>
                <li>
                  <a href='mailto:atelier@velora.com'>atelier@velora.com</a>
                </li>
                <li>
                  <a href='#colecao'>Explorar a colecao</a>
                </li>
              </ul>
              <ul className='nav-info'>
                <li className='nav-info-label'>Maison</li>
                <li>Fragrancia</li>
                <li>Banho e cabelo</li>
                <li>Pele e unhas</li>
              </ul>
              <ul className='nav-info'>
                <li className='nav-info-label'>Atendimento</li>
                <li>Segunda a sexta</li>
                <li>10h as 18h</li>
              </ul>
              <ul className='nav-info'>
                <li className='nav-info-label'>Avisos Legais</li>
                <li>Privacidade e Cookies</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
