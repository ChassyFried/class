const postList = document.querySelector('#post-list');
const singlePost = document.querySelector('#single-post');


if (postList) {

    fetch('https://jsonplaceholder.typicode.com/posts')
        .then(response => response.json())
        .then(posts => {

            posts.forEach(post => {

                const article = document.createElement('article');
                article.classList.add('post');

                const title = document.createElement('h2');

                const link = document.createElement('a');
                link.textContent = post.title;
                link.href = `blog.html?id=${post.id}`;

                title.appendChild(link);
                article.appendChild(title);

                postList.appendChild(article);

            });

        });

}



if (singlePost) {

    const params = new URLSearchParams(window.location.search);
    const postId = params.get('id');

    if (!postId || !/^\d+$/.test(postId)) {
        singlePost.textContent = 'Post not found.';
    } else {

        fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
            .then(response => response.json())
            .then(post => {

                if (!post.id) {
                    singlePost.textContent = 'Post not found.';
                    return;
                }

                return fetch(`https://jsonplaceholder.typicode.com/users/${post.userId}`)
                    .then(response => response.json())
                    .then(user => {

                        const article = document.createElement('article');
                        article.classList.add('post');

                        const title = document.createElement('h2');
                        title.textContent = post.title;

                        const body = document.createElement('p');
                        body.textContent = post.body;

                        const author = document.createElement('h4');
                        author.textContent = `Author: ${user.name}`;

                        const button = document.createElement('button');
                        button.textContent = 'Show Comments';
                        button.classList.add('comments-btn');

                        article.appendChild(title);
                        article.appendChild(body);
                        article.appendChild(author);
                        article.appendChild(button);

                        singlePost.appendChild(article);


                        button.addEventListener('click', () => {

                            const existingComments = article.querySelector('.comments');

                            if (existingComments) {

                                existingComments.remove();
                                button.textContent = 'Show Comments';

                            } else {

                                fetch(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`)
                                    .then(response => response.json())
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

                                    });

                            }

                        });

                    });

            });

    }

}