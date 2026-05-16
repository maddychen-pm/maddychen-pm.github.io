import { RouterProvider } from 'react-router-dom';
import { TvLoader } from './components/TvLoader';
import router from './router';

const App = () => {
  return (
    <>
      <TvLoader />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
