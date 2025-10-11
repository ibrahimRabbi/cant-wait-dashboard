import './App.css';
import { RouterProvider } from 'react-router';
import { router } from './router';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import { Toaster } from 'react-hot-toast';
import '@ant-design/v5-patch-for-react-19';

function App() {
  return (

    <Provider store={store}>
      <RouterProvider router={router} />
      <Toaster />
    </Provider>

  )
}

export default App
