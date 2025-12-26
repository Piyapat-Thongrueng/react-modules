import "./App.css";
import Faq from "./components/FAQ";
import {
  Header,
  MainContent,
  ProductSection,
  Footer,
} from "./components/Websection";

function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <Faq />
      <Footer />
    </div>
  );
}

export default App;
