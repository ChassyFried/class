
import { useEffect, useState } from 'react';

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(data => setPosts(data))
            .catch(error => console.error('Error:', error))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading posts...</p>;

    return (
        <>
            <header>
                <h1>My Blog</h1>
            </header>

            <main>
                <div id="post-list">
                    {posts.map(post => (
                        <article className="post" key={post.id}>
                            <h2>
                                <a href={`?id=${post.id}`}>
                                    {post.title}
                                </a>
                            </h2>
                        </article>
                    ))}
                </div>
            </main>
        </>
    );
}

export default Home;