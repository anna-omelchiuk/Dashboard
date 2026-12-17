import { all } from "redux-saga/effects";
import { watchFetchUsers } from "./usersSaga";
import { watchFetchPosts } from "./postsSaga";

export default function* rootSaga() {
  yield all([watchFetchUsers(), watchFetchPosts()]);
}
