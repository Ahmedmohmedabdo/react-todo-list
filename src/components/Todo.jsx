import { Card, CardContent, Grid, IconButton, Typography } from "@mui/material";
// icons
import CheckIcon from "@mui/icons-material/Check";
import DeleteOutlineOutlined from "@mui/icons-material/DeleteOutlineOutlined";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import { useContext } from "react";
import { ToDoContext } from "../context/TodoContext";
import { useToast } from "../context/ToastContext";

function Todo({ todo, showDelete, showUpdete }) {
  const { todos, setTodos } = useContext(ToDoContext);
  const { showHideToast } = useToast();

  function heandelUpdateClick(e) {
    e.currentTarget.blur();
    showUpdete(todo);
  }

  //Start Check Todo
  function heandelCheckConfirm() {
    const UptatedTodos = todos.map((t) => {
      if (t.id == todo.id) {
        t.isActive = !t.isActive;
      }
      return t;
    });
    setTodos(UptatedTodos);
    localStorage.setItem("todos", JSON.stringify(UptatedTodos));
    showHideToast("تم التعديل بنجاح ");
  }
  //End Check Todo

  function handelDleteClick() {
    showDelete(todo);
  }
  return (
    <>
      <Card
        className="toDo-active"
        sx={{ minWidth: 275, background: "#00574b", color: "white", mt: 4 }}
      >
        <CardContent>
          <Grid container spacing={1}>
            <Grid size={7}>
              <Typography
                variant="h6"
                sx={{
                  textAlign: "right",
                  textDecoration: todo.isActive ? "line-through" : "none",
                }}
              >
                {todo.titel}
              </Typography>

              <Typography sx={{ textAlign: "right" }} variant="caption">
                {todo.descripton}
              </Typography>
            </Grid>
            <Grid
              size={5}
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "2px",
                justifyContent: "flex-end",
              }}
            >
              {/* Icons Butons */}
              <IconButton
                onClick={heandelCheckConfirm}
                className="icon-button"
                style={{
                  color: todo.isActive ? "white" : "#8bc34a",
                  background: todo.isActive ? "#8bc34a" : "white",
                  border: "solid 3px #8bc34a ",
                }}
              >
                <CheckIcon />
              </IconButton>
              {/* Updete Button */}
              <IconButton
                className="icon-button"
                style={{
                  color: "#00838f",
                  background: "white",
                  border: "solid 3px #00838f ",
                }}
                onClick={heandelUpdateClick}
              >
                <ModeEditOutlineOutlinedIcon />
              </IconButton>
              {/* ===Updete Button===  */}
              <IconButton
                className="icon-button"
                style={{
                  color: "#c62828",
                  background: "white",
                  border: "solid 3px #c62828 ",
                }}
                onClick={handelDleteClick}
              >
                <DeleteOutlineOutlined />
              </IconButton>
              {/* ====Icons Butons==== */}
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}

export default Todo;
