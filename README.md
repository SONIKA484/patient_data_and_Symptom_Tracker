# Task 014 - React Hooks (useContext, useEffect, useRef)

## Overview

This project demonstrates the usage of React Hooks including:

* useContext
* useEffect
* useRef
* useState

The application simulates a simple Patient Management Dashboard where patient information is shared globally, data is fetched from an API, and symptoms can be tracked dynamically.

---

## Features

### 1. useContext

* Created a PatientContext
* Shared patient data globally
* Displayed patient details in Navbar and Dashboard
* Avoided prop drilling

### 2. useEffect

* Fetched patient data from an external API
* Used Axios for API requests
* Loaded data when the component mounts
* Displayed fetched patient information

### 3. useRef

* Auto-focused input field on page load
* Retrieved input values using references
* Cleared input fields after submission
* Managed DOM elements directly

### 4. useState

* Stored and displayed symptom data
* Updated UI dynamically when symptoms are added

### 5. useRef vs useState Comparison

* Observed component re-render behavior
* Compared state updates with ref updates
* Demonstrated performance differences

---

## Project Structure

```text
src
│
├── context
│   └── PatientContext.js
│
├── components
│   ├── Navbar.js
│   ├── Dashboard.js
│   ├── PatientList.js
│   ├── SymptomTracker.js
│   └── RefVsState.js
│
├── App.js
├── App.css
└── index.js
```

---

## Technologies Used

* React JS
* JavaScript (ES6+)
* Axios
* HTML5
* CSS3

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd task_014
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm start
```

---

## Learning Outcomes

By completing this project, I learned:

* Managing global state using Context API
* Performing API calls using useEffect
* Using Axios for data fetching
* Accessing DOM elements using useRef
* Understanding component re-rendering behavior
* Building reusable React components
