# Fruit Catalog

A simple fruit catalog website built with HTML, CSS, and JavaScript. It uses a hosted backend API to manage fruit records and supports login with access and refresh tokens.

## Features

- View all fruits
- Add a new fruit
- Edit an existing fruit
- Delete a fruit
- Log in to access protected operations
- Automatically refresh the access token

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- REST API
- Local Storage

## Pages

| Page | File | Description |
| --- | --- | --- |
| Catalog | `index.html` | Displays all fruits |
| Add Fruit | `add.html` | Adds a fruit |
| Edit Fruit | `edit.html` | Updates a fruit |
| Delete Fruit | `delete.html` | Deletes a fruit |
| Login | `login.html` | Signs the user in |

## Project Structure

```text
Fruit-catalog/
├── index.html
├── style.css
├── script.js
├── add.html
├── addFruit.js
├── edit.html
├── editFruit.js
├── delete.html
├── deleteFruit.js
├── login.html
├── login.css
├── login.js
└── tokenrefresher.js
```

## API

The frontend connects to:

```text
https://fruit-catalog-backend.onrender.com
```

### Fruit Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/fruits/` | Get all fruits |
| `GET` | `/fruits/:id` | Get one fruit |
| `POST` | `/fruits/` | Create a fruit |
| `PATCH` | `/fruits/:id` | Update a fruit |
| `DELETE` | `/fruits/:id` | Delete a fruit |

### Authentication Endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `POST` | `/users/signin` | Sign in |
| `POST` | `/users/token/refresh` | Refresh the access token |

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/AAymoodu/Fruit-catalog.git
```

2. Open the project directory:

```bash
cd Fruit-catalog
```

3. Open `index.html` in a browser or serve the directory with a local development server.

For example, using Python:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## Authentication

A successful login stores the following values in `localStorage`:

```javascript
localStorage.setItem("accesstoken", accessToken);
localStorage.setItem("refreshtoken", refreshToken);
```

The refresh script renews the access token every four minutes:

```javascript
setInterval(refreshTokenFunction, 240000);
``>

Protected requests include the access token as a bearer token:

```javascript
authorization: `Bearer ${accessToken}`
```

## Running Locally With a Local Backend

To use a backend running locally, replace the hosted API URL in the JavaScript files with:

```javascript
const url = "http://localhost:4000/fruits/";
```

Update the corresponding authentication and refresh URLs in `login.js` and `tokenrefresher.js`.

## Notes

- The repository is a frontend-only application.
- No package installation or build step is required.
- The catalog depends on the external backend being available.
- Fruit names and descriptions are inserted from API responses, so API data should be sanitized before rendering in production.
- Access tokens and refresh tokens should not be exposed in production JavaScript applications.
- Delete requests should include authentication and authorization checks if the backend requires them.

