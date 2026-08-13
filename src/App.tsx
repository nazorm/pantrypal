import { BrowserRouter } from 'react-router-dom';
import './App.css'
import { MainRoute } from './routes';

function App() {

  return (
    <>
      <BrowserRouter>
        <main className='w-full h-screen'>
          <MainRoute />
        </main>
      </BrowserRouter>
    </>
  )
}

export default App;
