import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { withRouter } from "react-router-dom";
import { UpArrow } from "./icons";
import { openMenu, closeMenu } from "../animations/menuAnimations";

// Define reducer

const Header = ({ history, dimensions }) => {
  const [menuState, setMenuState] = useState({ menuOpened: false });
  useEffect(() => {
    //Listening for page changes.
    history.listen(() => {
      setMenuState({ menuOpened: false });
    });
    if (menuState.menuOpened === true) {
      openMenu(dimensions.width);
    } else if (menuState.menuOpened === false) {
      closeMenu();
    }
  });

  return (
    <div className='header'>
      <div className='container'>
        <div className='row v-center space-between'>
          <div className='logo'>
            <NavLink to='/' exact>
              VELORA
            </NavLink>
          </div>
          <div
            className={`nav-toggle ${menuState.menuOpened ? "is-open" : ""}`}
            onClick={() => setMenuState({ menuOpened: true })}>
            <div
              className='hamburger-menu'>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div
              className='hamburger-menu-close'
              onClick={event => {
                event.stopPropagation();
                setMenuState({ menuOpened: false });
              }}>
              <UpArrow />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default withRouter(Header);
