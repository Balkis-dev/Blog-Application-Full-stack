import React from 'react';
import "react-toastify/dist/ReactToastify.css";
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// import store from "../../redux/store";
import { Provider } from "react-redux";
import store from './redux/store';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <Provider store= {store} >  
     <App />
  </Provider> 


    
  </React.StrictMode>
);
