import { all, call, put, takeLatest } from "redux-saga/effects";
import { fetchPosts, fetchComments } from "../api/api";
import { fetchPostsRequest, fetchPostsSuccess, fetchPostsFailure } from "../features/posts/postsSlice";

function* handleFetchPosts(action) {
  try {
    const userId = action.payload;
    const posts = yield call(fetchPosts, userId);

    const firstFive = posts.slice(0, 5);
    const comments = yield all(
      firstFive.map((post) => call(fetchComments, post.id))
    );

    const result = posts.map((post, index) => ({
      ...post,
      commentsCount: index < 5 ? comments[index].length : null,
    }));

    yield put(fetchPostsSuccess(result));
  } catch (err) {
    yield put(fetchPostsFailure(err.message || "Unknown error"));
  }
}

export function* watchFetchPosts() {
  yield takeLatest(fetchPostsRequest.type, handleFetchPosts);
}
