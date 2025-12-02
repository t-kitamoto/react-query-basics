import Products from './components/Products';
import Projects from './components/Projects';
import Todos from './components/Todos';

export default function App() {
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-4 py-2">
      <Todos />
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Projects />
        <Products />
      </div>
    </div>
  );
}
