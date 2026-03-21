import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import styled from "styled-components";
import About from "./components/About";
import Goodbye from "./components/Goodbye";
import Hello from "./components/Hello";
import Navigation from "./components/Navigation";

const AppContainer = styled.div`
  font-family: Arial, sans-serif;
  min-height: 100vh;
  background-color: #f5f5f5;
`;

const HomeContainer = styled.div`
  padding: 2rem;
  text-align: center;
`;

function App() {
  return (
    <Router>
      <AppContainer>
        <Navigation />
        <Routes>
          <Route
            path="/"
            element={
              <HomeContainer>
                <Hello />
                <Goodbye />
              </HomeContainer>
            }
          />
          <Route path="/about" element={<About />} />
        </Routes>
      </AppContainer>
    </Router>
  );
}

export default App;
