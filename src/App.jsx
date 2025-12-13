import Todo from "./components/Todo";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { UserProvider } from "./context/UserContext";
const App = () => {
  return (
    <UserProvider>
      <>
        <Router>
          <Routes>
            <Route path="/" element={<Root />} />
            <Route path="/login" exact element={<LoginForm />} />
            <Route path="/signup" exact element={<RegisterForm />} />
            <Route path="/home" exact element={<Todo />} />
          </Routes>
        </Router>
        </>
    </UserProvider>
  );
};

const Root = () => {
  const isAuthenticated = !!localStorage.getItem("token");
  return isAuthenticated ? (
    <Navigate to={"/home"} />
  ) : (
    <Navigate to={"/login"} />
  );
};

export default App;
