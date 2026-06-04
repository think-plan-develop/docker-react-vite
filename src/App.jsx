import EnvironmentDashboard from './EnvironmentDashboard';
import './App.css';

export default function App() {
  // Console environment variables
  console.log('Environment:', __ENV__);
  console.log('API URL:', __API_URL__);
  console.log('Debug Mode:', __DEBUG__);
  console.log('Full import.meta.env:', import.meta.env);

  return <EnvironmentDashboard />;
}