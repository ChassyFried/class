import { Link, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Blog() {
    const { id: postId } = useParams();

    const [post, setPost] = useState(null);
    const [author, setAuthor] = useState(null);
    const [comments, setComments] = useState([]);
    const [showComments, setShowComments] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {


        async function fetchPost() {
            try {
                if (!postId || !/^\d+$/.test(postId)) {
                    throw new Error('Invalid post ID');
                }

                const response = await fetch(
                    `https://jsonplaceholder.typicode.com/posts/${postId}`
                );

                if (!response.ok) {
                    throw new Error('Post not found');
                }

                const postData = await response.json();

                if (!postData.id) {
                    throw new Error('Post not found');
                }

                const userResponse = await fetch(
                    `https://jsonplaceholder.typicode.com/users/${postData.userId}`
                );

                if (!userResponse.ok) {
                    throw new Error('Author not found');
                }

                const userData = await userResponse.json();

                setPost(postData);
                setAuthor(userData);

            } catch (error) {
                console.error(error);
                setError(true);
            } finally {
                setLoading(false);
            }
        }

        fetchPost();
    }, [postId]);

    async function toggleComments() {
        if (showComments) {
            setShowComments(false);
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

            setComments(data);
            setShowComments(true);

        } catch (error) {
            console.error(error);
        }
    }

    if (loading) {
        return <p>Loading post...</p>;
    }

    if (error) {
        return <p>Post not found.</p>;
    }

    return (
        <main id="single-post">
            <Link className="backBtn" to="/">
                Back to posts
            </Link>

            <article className="post">
                <h2>{post.title}</h2>

                <p>{post.body}</p>

                <h4>Author: {author.name}</h4>

                <button
                    className="comments-btn"
                    onClick={toggleComments}
                >
                    {showComments ? 'Hide Comments' : 'Show Comments'}
                </button>

                {showComments && (
                    <section className="comments">
                        <h3>Comments</h3>

                        {comments.map(comment => (
                            <div className="comment" key={comment.id}>
                                <h4>{comment.name}</h4>
                                <p>{comment.body}</p>
                            </div>
                        ))}
                    </section>
                )}
            </article>
        </main>
    );
}