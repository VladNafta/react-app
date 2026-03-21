import { useState } from "react";
import styled from "styled-components";

const AboutContainer = styled.div`
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
`;

const AboutTitle = styled.h1`
  color: #333;
  font-size: 2.5rem;
  margin-bottom: 1rem;
`;

const AboutText = styled.p`
  font-size: 1.2rem;
  line-height: 1.6;
  color: #666;
`;

const ToggleButton = styled.button`
  background-color: #007bff;
  color: white;
  border: none;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  border-radius: 0.25rem;
  cursor: pointer;
  margin-top: 1rem;

  &:hover {
    background-color: #0056b3;
  }
`;

function About() {
  const [showMore, setShowMore] = useState(false);

  const toggleText = () => {
    setShowMore(!showMore);
  };

  return (
    <AboutContainer>
      <AboutTitle>Про нас</AboutTitle>
      <AboutText>
        {showMore
          ? "Це сторінка 'Про нас'. Тут можна розмістити інформацію про проект або команду. Ми займаємося розробкою веб-додатків з використанням сучасних технологій."
          : "Це сторінка 'Про нас'."}
      </AboutText>
      <ToggleButton onClick={toggleText}>
        {showMore ? "Показати менше" : "Показати більше"}
      </ToggleButton>
    </AboutContainer>
  );
}

export default About;
