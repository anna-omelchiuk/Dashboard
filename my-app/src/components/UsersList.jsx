import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsersRequest } from "../features/users/usersSlice";
import { fetchPostsRequest } from "../features/posts/postsSlice";

export default function UsersList({ selectedId, onSelect }) {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsersRequest());
  }, [dispatch]);

  const handleClick = (id) => {
    onSelect(id);
    dispatch(fetchPostsRequest(id));
  };

  return (
    <div className="card">
      <div className="card-header fw-bold">Користувачі</div>
      <div className="card-body">
        {loading && (
          <div className="text-center">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2 mb-0">Завантаження користувачів...</p>
          </div>
        )}

        {error && <div className="alert alert-danger">Помилка: {error}</div>}

        {!loading && !error && items.length > 0 && (
          <>
            <div className="alert alert-success py-2">Завантажено користувачів: {items.length}</div>
            <ul className="list-group">
              {items.map((u) => (
                <li
                  key={u.id}
                  className={"list-group-item list-group-item-action" + (u.id === selectedId ? " active" : "")}
                  style={{ cursor: "pointer" }}
                  onClick={() => handleClick(u.id)}
                >
                  <div className="fw-semibold">{u.name}</div>
                  <small>{u.email}</small>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
