import { call, put, takeLatest } from "redux-saga/effects";
import { fetchUsers } from "../api/api";
import {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFailure,
} from "../features/users/usersSlice";

function* handleFetchUsers() {
  try {
    const users = yield call(fetchUsers);
    yield put(fetchUsersSuccess(users));
  } catch (err) {
    yield put(fetchUsersFailure(err.message || "Unknown error"));
  }
}

export function* watchFetchUsers() {
  yield takeLatest(fetchUsersRequest.type, handleFetchUsers);
}
