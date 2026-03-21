import styled from 'styled-components';

const HelloTitle = styled.h1`
  color: #4CAF50;
  font-size: 3rem;
  text-align: center;
  margin: 2rem 0;
`;

function Hello() {
  return <HelloTitle>Привіт, React!</HelloTitle>;
}

export default Hello;
