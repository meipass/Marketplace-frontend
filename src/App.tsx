import "./App.css";
import Header from "./components/Header/Header";
import { ThemeProvider } from "@/providers/theme";

function App() {
  return (
    <ThemeProvider>
      <Header />
    </ThemeProvider>
  );
}

export default App;
