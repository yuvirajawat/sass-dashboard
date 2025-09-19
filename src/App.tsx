import ThemeProvider from "./components/theme/theme-provider";
import { ModeToggle } from "./components/theme/mode-toggle";

function App() {
  return (
    <ThemeProvider>
      <ModeToggle />
    </ThemeProvider>
  );
}

export default App;
