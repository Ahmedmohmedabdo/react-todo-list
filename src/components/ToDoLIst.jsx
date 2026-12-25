// components
import Todo from "./Todo";
import {
  Card,
  CardContent,
  Container,
  Typography,
  Button,
  Divider,
  ToggleButton,
  ToggleButtonGroup,
  Grid,
  TextField,
} from "@mui/material";
import { v4 as uuidv4 } from "uuid";
import { ToDoContext } from "../context/TodoContext";
import { useState, useContext, useEffect, useMemo } from "react";
// Dialog
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { TaostContext } from "../context/ToastContext";

function ToDoLIst() {
  const { todos, setTodos } = useContext(ToDoContext);
  const { showHideToast } = useContext(TaostContext);
  const [inputvalue, setInputvalue] = useState("");
  const [filterTodo, setFilterTodo] = useState("All");
  const [showDeleteAlert, setShowDeleteAlert] = useState(false);
  const [dialogTodo, setDialogTodo] = useState(null);
  // const [dialogUpdeteTodo, setDialogUpdeteTodo] = useState(null);
  // Updete state
  const [updeteTodo, setUpdeteTodo] = useState({
    titel: "",
    descripton: "",
  });
  const [open, setOpen] = useState(false);

  //  filters Todos
  let completedTodos = useMemo(() => {
    return todos.filter((item) => {
      return item.isActive;
    });
  }, [todos]);

  let notCompletedTodos = useMemo(() => {
    return todos.filter((item) => {
      return !item.isActive;
    });
  }, [todos]);

  let todosToBeRender = todos;

  if (filterTodo == "Completed") {
    todosToBeRender = completedTodos;
  } else if (filterTodo == "non-complete") {
    todosToBeRender = notCompletedTodos;
  }

  // get Todo data from localStorage
  useEffect(() => {
    let storageTodos = JSON.parse(localStorage.getItem("todos"));
    if (storageTodos) {
      setTodos(storageTodos);
    }
  }, []);
  // event heandelr Add Todo
  function heandelAddClick() {
    const newTodo = {
      id: uuidv4(),
      titel: inputvalue,
      descripton: "",
      isActive: false,
    };
    const UptateTodo = [...todos, newTodo];
    setTodos(UptateTodo);
    localStorage.setItem("todos", JSON.stringify(UptateTodo));
    setInputvalue("");
    showHideToast("تمت اضافه المهمه");
  }
  // Start Event Handlers

  //Start Delete Todo
  function heandelCloseDelete() {
    setShowDeleteAlert(false);
  }
  function openDeleteDialog(todo) {
    setDialogTodo(todo);
    setShowDeleteAlert(true);
  }
  function heandelDeleteConfirm() {
    const UptatedTodos = todos.filter((t) => t.id != dialogTodo.id);
    setTodos(UptatedTodos);
    localStorage.setItem("todos", JSON.stringify(UptatedTodos));
    setShowDeleteAlert(false);
    showHideToast("تم الحذف بنجاح");
  }
  //End Delete Todo

  //Start Updete Todo
  function heandelUpdeteConfirm() {
    const UptatedTodos = todos.map((t) => {
      if (t.id == dialogTodo.id) {
        return {
          ...t,
          titel: updeteTodo.titel,
          descripton: updeteTodo.descripton,
        };
      }
      return t;
    });
    setTodos(UptatedTodos);
    localStorage.setItem("todos", JSON.stringify(UptatedTodos));
    setOpen(false);
    showHideToast("تمت اضافه المهمه");
  }

  const handleClose = () => {
    setOpen(false);
  };
  function openUpdeteDialog(todo) {
    setDialogTodo(todo);
    setUpdeteTodo({
      titel: todo.titel,
      descripton: todo.descripton,
    });
    setOpen(true);
  }
  //End Updete Todo

  // display cardes Todo
  let todosJsx = todosToBeRender.map((item) => {
    return (
      <Todo
        key={item.id}
        todo={item}
        showUpdete={openUpdeteDialog}
        showDelete={openDeleteDialog}
      />
    );
  });

  return (
    <Container maxWidth="xs">
      {/* Updete Dialog */}
      <Dialog
        sx={{ direction: "rtl" }}
        open={open}
        onClose={handleClose}
        disableAutoFocus
      >
        <DialogTitle sx={{ color: "white" }}>تعديل مهمه </DialogTitle>
        <DialogContent>
          <form>
            <TextField
              margin="dense"
              label="تعديل مهمه"
              type="text"
              fullWidth
              variant="standard"
              value={updeteTodo.titel}
              onChange={(e) => {
                setUpdeteTodo({ ...updeteTodo, titel: e.target.value });
              }}
            />
            <TextField
              margin="dense"
              label="التفاصيل"
              type="text"
              fullWidth
              variant="standard"
              value={updeteTodo.descripton}
              onChange={(e) => {
                setUpdeteTodo({ ...updeteTodo, descripton: e.target.value });
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>الغاء التعديل</Button>
          <Button onClick={heandelUpdeteConfirm}>تاكيد </Button>
        </DialogActions>
      </Dialog>
      {/* ===Updete Dialog=== */}

      {/* Delete Dialog */}
      <Dialog
        sx={{ direction: "rtl" }}
        open={showDeleteAlert}
        onClose={heandelCloseDelete}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title" sx={{ color: "white" }}>
          هل انت متاكد من رغبتك فى حذف المهمه؟
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            لا يمكنك التراجع من الحذف بعد اتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={heandelCloseDelete} autoFocus>
            اغلاق
          </Button>
          <Button onClick={heandelDeleteConfirm}>نعم قم بالحذف</Button>
        </DialogActions>
      </Dialog>
      {/* ===Delete Dialog === */}

      <Card
        sx={{
          minWidth: 275,
          maxHeight: "80vh",
          overflow: "scroll",
          scrollbarWidth: "none",
        }}
      >
        <CardContent>
          <Typography
            sx={{ textAlign: "center", fontWeight: "bold" }}
            variant="h3"
          >
            مهامى
          </Typography>
          <Divider sx={{ background: "#4db6ac66" }} />
          {/* filters butons */}
          <ToggleButtonGroup
            value={filterTodo}
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              direction: "ltr",
              marginTop: "30px",
            }}
            color="primary"
          >
            <ToggleButton
              onClick={() => setFilterTodo("non-complete")}
              value="non-complete"
            >
              الغير المنجز
            </ToggleButton>
            <ToggleButton
              onClick={() => setFilterTodo("Completed")}
              value="Completed"
            >
              {" "}
              المنجز
            </ToggleButton>
            <ToggleButton onClick={() => setFilterTodo("All")} value="All">
              الكل
            </ToggleButton>
          </ToggleButtonGroup>
          {/* ====filters butons==== */}
          {/*  All To Do */}
          {/* <div className="cards"> */}
          {todosJsx}
          {/* </div> */}
          {/*  ====All To Do==== */}
          {/* Input Add Button */}
          <Grid container spacing={2} sx={{ marginTop: "20px" }}>
            <Grid
              size={8}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              <TextField
                onChange={(e) => {
                  setInputvalue(e.target.value);
                }}
                id="outlined-basic"
                label="عنوان المهمه"
                variant="outlined"
                style={{ width: "100%" }}
                value={inputvalue}
              />
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              <Button
                onClick={heandelAddClick}
                disabled={inputvalue.length <= 3}
                sx={{
                  width: "100%",
                  height: "100%",
                }}
                variant="contained"
              >
                اضافه
              </Button>
            </Grid>
          </Grid>
          {/* ===Input Add Button==== */}
        </CardContent>
      </Card>
    </Container>
  );
}

export default ToDoLIst;
