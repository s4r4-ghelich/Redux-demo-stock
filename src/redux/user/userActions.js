// export const fetchUser=()=>()=>{}

import axios from "axios";
import {
  FETCH_USERS_FAILURE,
  FETCH_USERS_REQUEST,
  FETCH_USERS_SUCCESS,
} from "./userTypes";

function fetchUserRequest() {
  return {
    type: FETCH_USERS_REQUEST,
  };
}
function fetchUserSuccess(users) {
  return {
    type: FETCH_USERS_SUCCESS,
    payload: users,
  };
}

function fetchUserFailure(error) {
  return {
    type: FETCH_USERS_FAILURE,
    payload: error,
  };
}
export function fetchUser() {
  return (dispatch) => {
    dispatch(fetchUserRequest());
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => dispatch(fetchUserSuccess(res.data)))
      .catch((err) => dispatch(fetchUserFailure(err.message)));
  };
}
