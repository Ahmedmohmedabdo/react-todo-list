import ToDoLIst from "./components/ToDoLIst";
import "./App.css";
import { ToDoContext } from "./context/TodoContext";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";
import { createTheme, ThemeProvider } from "@mui/material";
import { ToastProvider } from "./context/ToastContext";
const theme = createTheme({
  typography: {
    fontFamily: ["Alexandria"],
  },
  palette: {
    mode: "dark",
    primary: {
      main: "#26a69a",
    },
    background: {
      default: "#0b1f1c",
      paper: "#10302a",
    },
  },
});

const initialTodos = [
  {
    id: uuidv4(),
    titel: "المهمه الاولى",
    descripton: " التفاصيل الخاصه بالمهمه الاولى ",
    isActive: false,
  },
  {
    id: uuidv4(),
    titel: "المهمه  الثانيه",
    descripton: " التفاصيل الخاصه بالمهمه الثانيه ",
    isActive: false,
  },
];

function App() {
  const [todos, setTodos] = useState(initialTodos);

  return (
    <ThemeProvider theme={theme}>
      <ToastProvider>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "90vh",
            direction: "rtl",
          }}
        >
          <ToDoContext.Provider value={{ todos, setTodos }}>
            <ToDoLIst />
          </ToDoContext.Provider>
        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
