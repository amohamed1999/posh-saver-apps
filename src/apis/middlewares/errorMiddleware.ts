import {
  Middleware,
  MiddlewareAPI,
  isRejectedWithValue,
} from "@reduxjs/toolkit";
import HandleErrors from "@/utils/handleErrors";

const rtkQueryErrorLogger: Middleware =
  (_: MiddlewareAPI) => (next) => (action) => {
    // RTK Query uses `createAsyncThunk` from redux-toolkit under the hood, so we're able to utilize these matchers!
    if (isRejectedWithValue(action)) {
      // @ts-ignore
      HandleErrors(action?.payload?.data);
    }

    return next(action);
  };

export default rtkQueryErrorLogger;
