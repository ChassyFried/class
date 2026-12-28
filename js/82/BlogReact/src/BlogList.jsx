import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BlogList() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then(response => response.json())
            .then(data => setPosts(data))
            .catch(error => console.error(error));
    }, []);

    return (
        <main>
            <div id="post-list">
                {posts.map(post => (
                    <article className="post" key={post.id}>
                        <h2>
                            <Link to={`/blog/${post.id}`}>
                                {post.title}
                            </Link>
                        </h2>
                    </article>
                ))}
            </div>
        </main>
    );
}