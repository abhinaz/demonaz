import React from 'react';
import { bool } from 'prop-types';
import { StyledMenu } from './Menu.styled';
import {
  Link
} from "react-router-dom";


const Menu = ({ open, ...props }) => {
  
  const isHidden = open ? true : false;
  const tabIndex = isHidden ? 0 : -1;

  return (
    <StyledMenu open={open} aria-hidden={!isHidden} {...props}>
      <div>
        <nav>
          <ul>
            <li>
              <Link to="/" tabIndex={tabIndex} onClick={() => props.setOpen(false)}>
                <span aria-hidden="true">Home</span>
              </Link>
            </li>
            <li>
              <Link to="/db" tabIndex={tabIndex} onClick={() => props.setOpen(false)}>
                <span aria-hidden="true">Aurora DB Demo</span>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </StyledMenu>
  );
}

Menu.propTypes = {
  open: bool.isRequired,
}

export default Menu;