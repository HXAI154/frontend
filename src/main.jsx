
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import './i18next.js'; // Import the i18n configuration
import { AuthProvider } from './Authcontext'; // Ensure this is the correct path to Authcontext


ReactDOM.createRoot(document.getElementById('root')).render(
  
      <AuthProvider>
        <App />
      </AuthProvider>
);
