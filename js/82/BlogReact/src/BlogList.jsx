import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function BlogList() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Something went wrong');
                }
                return response.json();
            })
            .then(data => setUsers(data))
            .catch(error => console.error(error));
    }, []);

    return (
        <main>
            <div id="user-list">
                {users.map(user => (
                    <article className="user" key={user.id}>
                        <h2>
                            {user.name}
                        </h2>

                        <p>Company: {user.company.name}</p>

                        <Link to={`/blog/${user.id}`}>
                            View Posts
                        </Link>
                    </article>
                ))}
            </div>
        </main>
    );
}