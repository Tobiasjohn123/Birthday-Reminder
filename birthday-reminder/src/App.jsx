import React, { useState } from 'react';
import data from './data';
import List from './List';
function App() {
  const [people, setPeople] = useState(data);
  const clear = "list is cleared"
 
  return(
    <main>
      <section className="container">
        <div className="count">{people.length} <span>birthday today</span></div>
          {people.length === 0 ? <p>the list is cleared</p> : <List people={people}/> }
        <List people={people} />
     
        <button className='btn btn-primary' onClick={()=>setPeople([])}>clear the list</button>
        </section>
      </main>
  );

}

export default App;
