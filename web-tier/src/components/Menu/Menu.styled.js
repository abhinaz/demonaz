import styled from 'styled-components';

export const StyledMenu = styled.nav`
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: linear-gradient(145deg, #04162a 0%, #07223f 48%, #0b3259 100%);
  transform: ${({ open }) => open ? 'translateX(0)' : 'translateX(-100%)'};
  height: 100vh;
  text-align: left;
  width: min(420px, 90vw);
  padding: 5rem 2rem 2rem;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 95;
  border-right: 1px solid rgba(120, 207, 255, 0.35);
  box-shadow: 14px 0 38px rgba(0, 0, 0, 0.45);
  transition: transform 0.3s ease-in-out;
  @media (max-width: ${({ theme }) => theme.mobile}) {
      width: 100%;
      padding-top: 6.5rem;
    }

  ul {
    margin: 0;
    padding: 0;
    list-style: none;
    width: 100%;
  }

  li + li {
    margin-top: 0.8rem;
  }

  a {
    display: block;
    width: 100%;
    font-size: 1.3rem;
    text-transform: none;
    padding: 1rem 1.1rem;
    font-weight: bold;
    letter-spacing: 0.03rem;
    color: #FFFFFF;
    text-decoration: none;
    border-radius: 14px;
    border: 1px solid rgba(120, 207, 255, 0.28);
    background: rgba(3, 14, 28, 0.5);
    transition: color 0.3s linear, background-color 0.2s ease, transform 0.2s ease;
    @media (max-width: ${({ theme }) => theme.mobile}) {
      font-size: 1.1rem;
    }
    &:hover {
      color: #d8f4ff;
      background: rgba(39, 121, 172, 0.34);
      transform: translateX(4px);
    }
  }
`;