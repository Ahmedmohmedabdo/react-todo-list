import Snackbar from "@mui/material/Snackbar";
import { Alert, Stack } from "@mui/material";

export default function MySnackBar({ open ,massage }) {
  return (
    <Stack>
      <Snackbar
        open={open}
        autoHideDuration={5000}
        message="This Snackbar will be dismissed in 5 seconds."
      >
        <Alert sx={{ width: "100%" }}>{massage}</Alert>
      </Snackbar>
    </Stack>
  );
}
