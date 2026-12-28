const postList = document.querySelector('#post-list');
const singlePost = document.querySelector('#single-post');

function fetchData(url) {
    return fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Something went wrong');
            }
            return response.json();
        });
}

function displayPost(post, user, container, showComments = false) {
    const article = document.createElement('article');
    article.classList.add('post');

    const title = document.createElement('h2');

    if (showComments) {
        title.textContent = post.title;
    } else {
        const link = document.createElement('a');
        link.textContent = post.title;
        link.href = `blog.html?id=${post.id}`;
        title.appendChild(link);
    }

    const body = document.createElement('p');
    body.textContent = post.body;

    const author = document.createElement('h4');
    author.textContent = `Author: ${user.name}`;

    article.appendChild(title);
    article.appendChild(body);
    article.appendChild(author);

    if (showComments) {
        const button = document.createElement('button');
        button.textContent = 'Show Comments';
        button.classList.add('comments-btn');

        article.appendChild(button);

        button.addEventListener('click', () => {
            const existingComments = article.querySelector('.comments');

            if (existingComments) {
                existingComments.remove();
                button.textContent = 'Show Comments';
            } else {
                fetchData(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`)
                    .then(comments => {
                        const section = document.createElement('section');
                        section.classList.add('comments');

                        const heading = document.createElement('h3');
                        heading.textContent = 'Comments';

                        section.appendChild(heading);

                        comments.forEach(comment => {
                            const commentDiv = document.createElement('div');
                            commentDiv.classList.add('comment');

                            const commentTitle = document.createElement('h4');
                            commentTitle.textContent = comment.name;

                            const commentBody = document.createElement('p');
                            commentBody.textContent = comment.body;

                            commentDiv.appendChild(commentTitle);
                            commentDiv.appendChild(commentBody);

                            section.appendChild(commentDiv);
                        });

                        article.appendChild(section);
                        button.textContent = 'Hide Comments';
                    })
                    .catch(error => console.error(error));
            }
        });
    }

    container.appendChild(article);
}

if (postList) {
    fetchData('https://jsonplaceholder.typicode.com/posts')
        .then(posts => {
            posts.forEach(post => {
                fetchData(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
                    .then(user => {
                        displayPost(post, user, postList);
                    })
                    .catch(error => console.error(error));
            });
        })
        .catch(error => console.error(error));
}

if (singlePost) {
    const params = new URLSearchParams(window.location.search);
    const postId = params.get('id');

    if (!postId || !/^\d+$/.test(postId)) {
        singlePost.textContent = 'Post not found.';
    } else {
        fetchData(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(post => {
                if (!post.id) {
                    singlePost.textContent = 'Post not found.';
                    return;
                }

                return fetchData(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
                    .then(user => {
                        displayPost(post, user, singlePost, true);
                    });
            })
            .catch(error => {
                console.error(error);
                singlePost.textContent = 'Unable to load post.';
            });
    }
}