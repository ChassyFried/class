import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Blog() {
    const { id: userId } = useParams();

    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [comments, setComments] = useState({});
    const [showComments, setShowComments] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        async function fetchUser() {
            try {
                if (!userId || !/^\d+$/.test(userId)) {
                    throw new Error('Invalid user ID');
                }

                const userResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${userId}`
                );

                if (!userResponse.ok) {
                    throw new Error('User not found');
                }

                const userData = await userResponse.json();

                if (!userData.id) {
                    throw new Error('User not found');
                }

                const postsResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
                );

                if (!postsResponse.ok) {
                    throw new Error('Could not fetch posts');
                }

                const postsData = await postsResponse.json();

                setUser(userData);
                setPosts(postsData);

            } catch (error) {
                console.error(error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchUser();
    }, [userId]);

    async function toggleComments(postId) {
        if (showComments[postId]) {
            setShowComments(prev => ({
                ...prev,
                [postId]: false
            }));
            return;
        }

        try {
            const response = await fetch(
                `https://jsonplaceholder.typicode.com/comments?postId=${postId}`
            );

            if (!response.ok) {
                throw new Error('Could not fetch comments');
            }

            const data = await response.json();

            setComments(prev => ({
                ...prev,
                [postId]: data
            }));

            setShowComments(prev => ({
                ...prev,
                [postId]: true
            }));

        } catch (error) {
            console.error(error);
        }
    }

    if (loading) {
        return <p>Loading user...</p>;
    }

    if (error) {
        return <p>User not found.</p>;
    }

    return (
        <main id="single-user">

            <Link className="backBtn" to="/">
                Back to users
            </Link>

            <section className="user-details">
                <h1>{user.name}</h1>

                <p>Company: {user.company.name}</p>

                <p>Email: {user.email}</p>

                <p>Website: {user.website}</p>
            </section>

            <div id="user-posts">
                {posts.map(post => (
                    <article className="post" key={post.id}>

                        <h2>{post.title}</h2>

                        <p>{post.body}</p>

                        <button
                            className="comments-btn"
                            onClick={() => toggleComments(post.id)}
                        >
                            {showComments[post.id] ? 'Hide Comments' : 'Show Comments'}
                        </button>

                        {showComments[post.id] && (
                            <section className="comments">
                                <h3>Comments</h3>

                                {comments[post.id]?.map(comment => (
                                    <div className="comment" key={comment.id}>
                                        <h4>{comment.name}</h4>

                                        <p>{comment.body}</p>
                                    </div>
                                ))}
                            </section>
                        )}

                    </article>
                ))}
            </div>

        </main>
    );
}