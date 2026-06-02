# 🧠 Quiz Master

An interactive and responsive quiz application built using **HTML, CSS, and Vanilla JavaScript**. Quiz Master allows users to test their knowledge across multiple categories and difficulty levels while tracking scores, managing time, and reviewing answers at the end of the quiz.

---

## 🚀 Features

### 📚 Multiple Categories
Choose from a variety of quiz categories:

- 💻 Computers
- 🔬 Science
- ⚽ Sports
- 📜 History

### 🎯 Difficulty Levels

Select your preferred difficulty:

- 🟢 Easy
- 🟡 Medium
- 🔴 Hard

Each difficulty comes with a different timer duration.

### ⏱️ Dynamic Timer

The application automatically sets a timer based on the selected difficulty:

| Difficulty | Time |
|------------|------|
| Easy | 30 Seconds |
| Medium | 20 Seconds |
| Hard | 10 Seconds |

When the timer reaches zero, the quiz automatically proceeds to the next question.

### 📈 Progress Tracking

- Real-time progress bar
- Question counter
- Live score updates

### ✅ Instant Feedback

After selecting an answer:

- Correct answers are highlighted in green
- Incorrect answers are highlighted in red
- The correct answer is revealed immediately

### 🏆 High Score System

The highest score is saved using Local Storage and remains available even after refreshing the page.

### 🌙 Dark Mode

Users can switch between themes using the built-in theme toggle button.

Theme preference is saved automatically.

### 📝 Answer Review

After completing the quiz, users can review:

- Each question
- Their selected answer
- The correct answer

### 💾 Local Storage Support

The application stores:

- High Score
- Quiz Progress
- Fetched Questions
- Theme Preference

This helps preserve user data between sessions.

### 📱 Responsive Design

The application works smoothly on:

- Desktop
- Tablet
- Mobile Devices

---

## 🛠️ Built With

- HTML5
- CSS3
- JavaScript (ES6)
- Open Trivia Database API
- Browser Local Storage

---

## 📂 Project Structure

```text
Quiz-Master/
│
├── index.html
├── style.css
├── app.js
└── README.md
```

---

## ⚙️ How It Works

1. User selects a category.
2. User selects a difficulty level.
3. Questions are fetched from the Open Trivia Database API.
4. Questions are shuffled randomly.
5. A timer starts for each question.
6. User selects an answer.
7. Score and progress update automatically.
8. After all questions are completed:
   - Final score is displayed
   - High score is updated
   - Answer review section is generated

---

## 🧠 Concepts Used

This project helped practice and implement:

- DOM Manipulation
- Event Handling
- Fetch API
- Async/Await
- Local Storage
- Timers and Intervals
- Dynamic Rendering
- Array Methods
- Responsive Design
- State Management

---

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/your-username/quiz-master.git
```

### Open the Project

Simply open:

```text
index.html
```

inside your browser.

No installation or build tools required.

---

## 🌐 API Used

### Open Trivia Database (OpenTDB)

https://opentdb.com/

This API provides all quiz questions used within the application.

---

## 🔮 Future Improvements

Potential features for future versions:

- User Authentication
- Global Leaderboards
- More Categories
- Sound Effects
- Quiz History
- Multiplayer Mode
- Custom Quiz Creation
- Animated Transitions
- Category Images
- Achievement Badges

---

## 🤝 Contributing

Contributions are welcome.

Feel free to fork this repository, improve the project, and submit a pull request.

---

## 📄 License

This project is open-source and available for educational and personal use.

---

## ⭐ Support

If you enjoyed this project or found it useful, consider giving the repository a star.

It helps support future development and motivates further improvements.

⭐ Happy Coding!