import Carousel from './components/Carousel';
import Footer from './components/Footer';
import { Home, About } from './pages';

const App = () => {
    return (
        <main>
            <Home />
            <About />
            <Carousel />
            <Footer />
        </main>
    );
};
export default App;
