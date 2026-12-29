const userList = document.querySelector<HTMLDivElement>('#user-list');
const singleUser = document.querySelector<HTMLDivElement>('#single-user');
const userPosts = document.querySelector<HTMLDivElement>('#user-posts');

interface User {
  id: number; name: string; username: string; email: string; company: {
    name: string;
  };
}

interface Post {
  id: number; userId: number; title: string; body: string;
}

interface Comment {
  postId: number; id: number; name: string; body: string;
}

function fetchData<T>(url: string): Promise<T> {
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('Something went wrong');
      }
      return response.json();
    });
}

function displayUser(user: User) {
  const article = document.createElement('article');
  article.classList.add('user');

  const name = document.createElement('h2');
  name.textContent = user.name;

  const company = document.createElement('p');
  company.textContent = `Company: ${user.company.name}`;

  const link = document.createElement('a');
  link.textContent = 'View Posts';
  link.href = `blog.html?id=${user.id}`;

  article.appendChild(name);
  article.appendChild(company);
  article.appendChild(link);

  if (userList) {
    userList.appendChild(article);
  }
}

function displayUserDetails(user: User) {
  const name = document.createElement('h1');
  name.textContent = user.name;

  const company = document.createElement('p');
  company.textContent = `Company: ${user.company.name}`;

  if (singleUser) {
    singleUser.appendChild(name);
    singleUser.appendChild(company);
  }

}

function displayPost(post: Post) {
  const article = document.createElement('article');
  article.classList.add('post');

  const title = document.createElement('h2');
  title.textContent = post.title;

  const body = document.createElement('p');
  body.textContent = post.body;

  const button = document.createElement('button');
  button.textContent = 'Show Comments';
  button.classList.add('comments-btn');

  article.appendChild(title);
  article.appendChild(body);
  article.appendChild(button);

  button.addEventListener('click', () => {
    const existingComments = article.querySelector('.comments');

    if (existingComments) {
      existingComments.remove();
      button.textContent = 'Show Comments';
    } else {
      button.disabled = true;

      fetchData<Comment[]>(`https://jsonplaceholder.typicode.com/comments?postId=${post.id}`)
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
        .catch((error : unknown) => {
          console.error(error);
          button.textContent = 'Try Again';
        })
        .finally(() => {
          button.disabled = false;
        });
    }
  });

  if (userPosts) {
    userPosts.appendChild(article);
  }
}

if (userList) {
  fetchData<User[]>('https://jsonplaceholder.typicode.com/users')
    .then(users => {
      users.forEach(user => {
        displayUser(user);
      });
    })
    .catch((error : unknown)  => console.error(error));
}

if (singleUser && userPosts) {
  const params = new URLSearchParams(window.location.search);
  const userId = params.get('id');

  if (!userId || !/^\d+$/.test(userId)) {
    singleUser.textContent = 'User not found.';
  } else {
    Promise.all([
      fetchData<User>(`https://jsonplaceholder.typicode.com/users/${userId}`),
      fetchData<Post[]>(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
    ])
      .then(([user, posts]) => {
        if (!user.id) {
          singleUser.textContent = 'User not found.';
          return;
        }

        displayUserDetails(user);

        if (posts.length === 0) {
          userPosts.textContent = 'No posts found.';
          return;
        }

        posts.forEach(post => {
          displayPost(post);
        });
      })
      .catch((error : unknown)  => {
        console.error(error);
        singleUser.textContent = 'Unable to load user.';
      });
  }
}