import { useState, useEffect } from "react";

// Forskellen på user og post json
// User JSON indeholder information om brugere, såsom navn, email og billede.
// Post JSON indeholder indlæg, som brugerne har lavet, herunder titel og indhold.
// Derudover har de en reference til brugeren som har oprettet indlægget.

function PostList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState("");

  async function fetchPosts() {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );
      if (!response.ok) {
        throw new Error(`Fejl ${response.status}: Kunne ikke hente data`);
      }

      const data = await response.json();
      setPosts(data.slice(0, 10));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  // Vis loading besked
  if (loading) {
    return (
      <div className="posts-section">
        <h2>Latest Posts</h2>
        <p>⏳ Henter posts...</p>
      </div>
    );
  }

  // Vis fejl besked
  if (error) {
    return (
      <div className="posts-section">
        <h2>Latest Posts</h2>
        <p style={{ color: "red" }}>❌ Fejl: {error}</p>
        <button onClick={() => window.location.reload()}>
          🔄 Prøv igen
        </button>
      </div>
    );
  }

  // Vis data når alt er OK
   // Filtrér posts baseret på søgning
    const filteredPosts = posts.filter(post => {
    const matchesSearch =
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUser =
        selectedUserId === "" || post.userId.toString() === selectedUserId;

    return matchesSearch && matchesUser;
    });

  return (
    <div className="posts-section">
      <h2>Latest Posts</h2>

      {/* Søgefelt */}
      <input
        type="text"
        placeholder="🔍 Søg i posts..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "20px",
          border: "1px solid #ccc",
          borderRadius: "5px"
        }}
      />

        <select
            value={selectedUserId}
            onChange={e => setSelectedUserId(e.target.value)}
            style={{ padding: "10px" }}
        >
            <option value="">👥 Alle brugere</option>
            {[1, 2, 3, 4, 5].map(id => (
        <option key={id} value={id}>
            User {id}
        </option>
        ))}
    </select>

      {loading && <p>⏳ Henter posts...</p>}

      {!loading && (
        <>
          <p>
            📊 Viser {filteredPosts.length} af {posts.length} posts
          </p>
          <ul className="posts-list">
            {filteredPosts.map(post => (
              <li key={post.id} className="post-item">
                <h3>
                  Post #{post.id}: {post.title}
                </h3>
                <p>{post.body.substring(0, 100)}...</p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default PostList;