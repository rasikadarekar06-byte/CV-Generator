cv/
├── src/
│ ├── App.jsx
│ ├── main.jsx
│ ├── CVContext.js
│ ├── index.html
│ ├── index.css
│ ├── pages/
│ │ ├── editor.jsx
│ │ ├── editor.css
│ │ ├── home.jsx
│ │ └── preview.jsx
│ └── templates/
│ ├── templates1.css
│ └── templates.jsx# CV Generator


Clone the repository:

bash

git clone https://github.com/rasikadarekar06-byte/CV-Generator.git
cd CV-Generator
Set up a new React project:

 new React project with the following command:

bash

npm create vite@latest .
Follow the prompts to set up a React project.

Install dependencies:

After setting up the project, install the necessary dependencies:

bash

npm install
Create the folder structure:

Inside the src directory, create the following folders and files:

bash
Copy
Edit
mkdir -p src/pages src/templates
touch src/App.jsx src/main.jsx src/CVContext.js src/index.html src/index.css
touch src/pages/editor.jsx src/pages/editor.css src/pages/home.jsx src/pages/preview.jsx
touch src/templates/templates1.css src/templates/templates.jsx



