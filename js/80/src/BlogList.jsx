import { useState, useEffect } from 'react';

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
                            <a href={`/?id=${post.id}`}>
                                {post.title}
                            </a>
                        </h2>
                    </article>
                ))}
            </div>
        </main>
    );
}