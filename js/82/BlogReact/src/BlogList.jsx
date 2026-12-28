import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BlogList() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts?_expand=user')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Something went wrong');
                }
                return response.json();
            })
            .then(data => setPosts(data))
            .catch(error => console.error(error));
    }, []);

    return (
        <main>
            <div id="post-list">
                {posts.map(post => (
                    <article className="post" key={post.id}>
                        <h2>
                            <Link id="title" to={`/blog/${post.id}`}>
                                {post.title}
                            </Link>
                        </h2>

                        <p>Author: {post.user.name}</p>
                        <p id="company">{post.user.company.name}</p>
                    </article>
                ))}
            </div>
        </main>
    );
}