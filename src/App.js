import './App.css';
import Fifthcomponent from './components/Fifthcomponent';
import Firstcomponent from './components/Firstcomponent';
import Fourthcomponent from './components/Fourthcomponent';
import Secondcomponent from './components/Secondcomponent';
import Thirdcomponent from './components/Thirdcomponent';
import Sixthcomponent from './components/Sixthcomponent';
import Seventhcomponent from './components/Seventhcomponent';
import Eigthcomponent from './components/Eigthcomponent';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Notfound from './components/Notfound';
function App() {
  return (
    <Router>
      <div className="App">

        <nav>
          <Link to="/first" className='navlinks'>First</Link>
          <Link to="/second" className='navlinks'>Second</Link>
          <Link to="/third" className='navlinks'>Third</Link>
          <Link to="/fourth" className='navlinks'>Fourth</Link>
          <Link to="/fifth" className='navlinks'>Fifth</Link>
          <Link to="/sixth" className='navlinks'>Sixth</Link>
          <Link to="/seventh" className='navlinks'>Seventh</Link>
          <Link to="/eighth" className='navlinks'>Eighth</Link>
        </nav>
      <header className="App-header">
        <h1> Welcome to learning react </h1>
        <h2>React is fun</h2>
      </header>
        {/* below we render/display/show our components */}
        <Routes>
          <Route path= "/first" element={<Firstcomponent />} />
          <Route path= "/second" element={<Secondcomponent/>} />
          <Route path= "/third" element={<Thirdcomponent />} />
          <Route path= "/fouth" element={<Fourthcomponent />} />
          <Route path= "/fifth" element={<Fifthcomponent />} />
          <Route path= "/sixth" element={<Sixthcomponent />} />
          <Route path= "/seventh" element={<Seventhcomponent />} />
          <Route path= "/eigth" element={<Eigthcomponent />} />
          <Route path='*' element={<Notfound/>} />
        </Routes>
        
    </div>
    </Router>
  );
}

export default App;

// jsx -> javascript html css code 

// npmstart => node package module 
// npx      => node package execure 

// app.js is the route component
