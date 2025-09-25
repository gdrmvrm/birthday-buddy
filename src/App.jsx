import { useState } from 'react';
import data from './data';
import List from './components/List';

const App = () => {
  const [people, setPeople] = useState(data);

  const handleClick = () => {
    setPeople([]);
  };

  return (
    <main>
      <section className="container">
        <h3>{people.length > 0 ? `${people.length} Birthdays Today` : `No Birthdays Today`}</h3>
        <List people={people} />
        <button type="button" onClick={handleClick} className="btn btn-block">
          Clear All
        </button>
      </section>
    </main>
  );
};
export default App;
