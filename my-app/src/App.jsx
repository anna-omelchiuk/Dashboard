import React, { useState } from "react";
import { Provider } from "react-redux";
import store from "./app/store";
import UsersList from "./components/UsersList";
import PostsList from "./components/PostsList";

function App() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <Provider store={store}>
      <div className="container py-4">
        <h1 className="mb-4">Дешборд користувачів</h1>
        <div className="row">
          <div className="col-md-4 mb-3">
            <UsersList selectedId={selectedId} onSelect={setSelectedId} />
          </div>
          <div className="col-md-8">
            <PostsList selectedId={selectedId} />
          </div>
        </div>
      </div>
    </Provider>
  );
}

export default App;
