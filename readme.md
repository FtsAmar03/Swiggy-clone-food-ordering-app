# Swiggy Clone – Food Ordering Web Application 🍔

A React-based food ordering web application inspired by Swiggy. This project focuses on building a modern food discovery and ordering experience using React, Tailwind CSS, Redux Toolkit, and live API integration.

## 🚀 Features

- **Home Page:** Displays food categories, grocery options, and restaurant discovery sections.
- **Restaurant Listing:** Fetches restaurant information dynamically using the Swiggy API.
- **Restaurant Menu:** Displays restaurant-specific food items and menu categories.
- **Food Filtering:** Filter menu items based on Veg and Non-Veg preferences.
- **Add to Cart:** Add food items to the cart and manage item quantities.
- **Cart Management:** Manage cart state globally using Redux Toolkit.
- **Dynamic Routing:** Navigate between home, restaurant listings, restaurant menus, and checkout pages.
- **Loading UI:** Displays shimmer loading effects while restaurant data is being fetched.
- **Reusable Components:** Uses reusable React components for restaurants, food cards, grocery cards, and menu items.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Building user interfaces |
| JavaScript (ES6+) | Application logic |
| Redux Toolkit | Global state management |
| React Redux | Connecting Redux with React |
| React Router | Client-side navigation |
| Tailwind CSS | Styling and responsive layouts |
| Parcel | Development server and bundler |
| REST API / Fetch API | Fetching restaurant and menu data |

## 📂 Project Structure

```text
Day20/
│
├── src/
│   ├── components/
│   │   ├── Home.js
│   │   ├── Header.js
│   │   ├── Restaurant.js
│   │   ├── RestaurantMenu.js
│   │   ├── RestCard.js
│   │   ├── MenuCard.js
│   │   ├── RestInfo.js
│   │   ├── GroceryOption.js
│   │   ├── FoodOption.js
│   │   ├── DineOption.js
│   │   ├── Checkout.js
│   │   └── Shimmer.js
│   │
│   ├── Store/
│   │   ├── CartSlicer.js
│   │   └── stores.js
│   │
│   ├── Utils/
│   │   ├── FoodData.js
│   │   ├── Grocery.js
│   │   └── DineData.js
│   │
│   ├── App.js
│   ├── index.css
│   └── index.html
│
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd Day20
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npx parcel src/index.html
```

**5. Open in your browser**

```text
http://localhost:1234
```

## 🧠 Key Learning Outcomes

While developing this project, I practised and learned:

- React Functional Components and Props.
- React Hooks (`useState`, `useEffect`).
- Dynamic routing using React Router.
- Fetching and handling API data.
- Handling nested API responses.
- State management using Redux Toolkit.
- Creating Redux Slices and Actions.
- Using `useSelector` and `useDispatch`.
- Implementing reusable components.
- Conditional rendering and filtering.
- Styling components using Tailwind CSS.

## 🔮 Future Improvements

- Complete food search functionality.
- Improve cart and checkout experience.
- Add price calculation and order summary.
- Improve responsive design for mobile devices.
- Add user authentication.
- Improve API error handling and loading states.

## ⚠️ Disclaimer

This project is developed for educational and learning purposes. It is inspired by Swiggy and is not affiliated with or officially associated with Swiggy.

Restaurant data is fetched from publicly accessible Swiggy endpoints. API availability and CORS proxy access may change over time.

## 👨‍💻 Author

**Amar Kumar Ghosh**

B.Tech Computer Science and Engineering Student

[GitHub](https://github.com/FtsAmar03) | [LinkedIn](https://www.linkedin.com/in/amar-ghosh-705a73283)