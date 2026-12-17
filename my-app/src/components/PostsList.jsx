import { useSelector } from "react-redux";

export default function PostsList({ selectedId }) {
  const { items, loading, error } = useSelector((state) => state.posts);

  return (
    <div className="card">
      <div className="card-header fw-bold">Пости користувача</div>
      <div className="card-body">
        {!selectedId && (<p className="text-muted mb-0">Виберіть користувача.</p>)}

        {loading && (
          <div className="text-center">
            <div className="spinner-border text-success" role="status"></div>
            <p className="mt-2 mb-0">Завантаження постів і коментарів...</p>
          </div>
        )}

        {error && <div className="alert alert-danger">Помилка: {error}</div>}

        {selectedId && !loading && !error && items.length > 0 && (
          <>
            <div className="alert alert-success py-2">Завантажено постів: {items.length}</div>
            <ul className="list-group">
              {items.map((post) => (
                <li key={post.id} className="list-group-item">
                  <div className="d-flex justify-content-between align-items-start">
                    <h6 className="mb-1">{post.title}</h6>
                    {post.commentsCount !== null && (<span className="badge bg-secondary ms-2">Коментарів: {post.commentsCount}</span>)}
                  </div>
                  <p className="mb-0 small text-muted">{post.body}</p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}
