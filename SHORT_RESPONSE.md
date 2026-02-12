# Short Response Questions

Answer each of these questions completely but concisely. Use the proper technical terminology. You may refer to the [Marcy Lab School Docs](https://marcylabschool.gitbook.io/marcy-lab-school-docs) or Google but do NOT copy and paste definitions or explanations verbatim. 

You can earn up to 6 points for each response (3 points for writing quality, 3 points for technical content). 

Before submitting your responses, use a spell checker / AI to ensure that you have no grammar or spelling mistakes.

## Question 1: Asynchronous Code

Functions like `fetch()` are "asynchronous". Explain what that means and why it is so important to be able to execute code asynchronously?

**Your Answer:**
Functions like `fetch()` are asynchronous, which means they don’t stop the rest of the code from running while waiting for a task to finish. This is important because tasks like fetching data from a server take time, and running them asynchronously keeps the app responsive and lets other code run at the same time.

## Question 2: GET vs. POST

What is the difference between a `GET` request and a `POST` request? Provide examples in real world applications where each might be used under the hood?

**Your Answer:**
A `GET` request retrieves data from a server, usually with parameters in the `URL`, like searching for products on a website. A `POST` request sends data to the server to create or update something, like submitting a form or adding an item to a cart. `GET` is for reading data, `POST` is for sending or changing data.

## Question 3: What is Vite and Why Use It?

What is Vite? What problem does it solve? And are there alternatives?

**Your Answer:**
`Vite` is a modern frontend build tool that makes development faster with hot reloading and only bundles code for production. It solves slow build and reload issues from older tools. Alternatives include Webpack, Parcel, and Rollup.
