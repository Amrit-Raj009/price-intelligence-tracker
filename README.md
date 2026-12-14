# Price Intelligence Tracker

A full-stack web application to manage and track product prices using a simple dashboard.

## Features

- Add new products with name and price.
- View all saved products.
- Edit product details.
- Delete individual products.
- Search products by name.
- Sort products by price.
- View dashboard statistics.
- Store product data in MongoDB Atlas.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

## Project Structure

```text
price-intelligence-tracker/
│
├── models/
│   └── product.js
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Installation and Setup

1. Clone the repository.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root and add your MongoDB connection string:

```text
MONGODB_URI=your_mongodb_connection_string
```

4. Start the backend server:

```bash
node server.js
```

5. Open `index.html` using VS Code Live Server.

## Future Improvements

- Product price history.
- Price comparison across multiple stores.
- Price drop notifications.
- Product price charts.

## Author

Developed as a full-stack development project.