import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import "./App.css";
import Card from "./components/MyCard";
import Navigation from "./components/Navigation";
import PaginationComponent from "./components/PaginationComponent";

const cardsData = [
  {
    id: 1,
    title: "Bootstrap Grid",
    image: "https://www.5.ua/media/pictures/original/294303.jpg?t=1725796673",
    text: "Адаптивна сітка Bootstrap для создання responsive макетів",
    buttonText: "Дізнатися більше"
  },
  {
    id: 2,
    title: "React Components",
    image: "https://www.5.ua/media/pictures/original/294303.jpg?t=1725796673",
    text: "Модульні компоненти для побудови веб-додатків",
    buttonText: "Розглянути"
  },
  {
    id: 3,
    title: "Responsive Design",
    image: "https://www.5.ua/media/pictures/original/294303.jpg?t=1725796673",
    text: "Дизайн, який прекрасно виглядає на всіх пристроях",
    buttonText: "Переглянути"
  },
  {
    id: 4,
    title: "Web Development",
    image: "https://www.5.ua/media/pictures/original/294303.jpg?t=1725796673",
    text: "Сучасні технології для розробки веб-сайтів",
    buttonText: "Посетити"
  },
  {
    id: 5,
    title: "UI Components",
    image: "https://www.5.ua/media/pictures/original/294303.jpg?t=1725796673",
    text: "Готові компоненти для швидкої розробки інтерфейсів",
    buttonText: "Дослідити"
  },
  {
    id: 6,
    title: "Best Practices",
    image: "https://www.5.ua/media/pictures/original/294303.jpg?t=1725796673",
    text: "Найкращі практики при роботі з React і Bootstrap",
    buttonText: "Вивчити"
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(cardsData.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCards = cardsData.slice(startIndex, endIndex);

  return (
    <section className="app">
      <header className="app-header">
        <Navigation />
      </header>
      <main>
        <Container className="py-5">
          <h1 className="mb-5 text-center">Адаптивний список карток</h1>
          <Row className="g-4 mb-5">
            {currentCards.map((cardData) => (
              <Col key={cardData.id} xs={12} sm={6} md={4} lg={3}>
                <Card {...cardData} />
              </Col>
            ))}
          </Row>

          <PaginationComponent
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </Container>
      </main>
    </section>
  );
}

export default App;
