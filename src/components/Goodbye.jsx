import styled from "styled-components";

const GoodbyeTitle = styled.h1`
  color: #f44336;
  font-size: 3rem;
  text-align: center;
  margin: 2rem 0;
`;

function Goodbye() {
  return <GoodbyeTitle>До побачення, React!</GoodbyeTitle>;
}

export default Goodbye;
