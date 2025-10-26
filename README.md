# Frontend Mentor - Base Apparel coming soon page solution

This is a solution to the [Base Apparel coming soon page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/base-apparel-coming-soon-page-5d46b47f8db8a7063f9331a0). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Frontend Mentor - Base Apparel coming soon page solution](#frontend-mentor---base-apparel-coming-soon-page-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
  - [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Receive an error message when the `form` is submitted if:
  - The `input` field is empty
  - The email address is not formatted correctly

### Screenshot

<p align="center">
  <img src="./public/Base-apparell-comming-soon-page-Desktop.jpg" width="600" alt="vista desktop" />
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./public/Base-apparell-comming-soon-page-Mobile.jpg" width="300" alt="Vista mobile" />
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./public/Base-apparell-comming-soon-page-active.jpg" width="300" alt="Vista active" />
</p>


### Links

- Solution with vanilla JS URL: [VanillaJs-Code](https://github.com/devcjoha/Base-Apparel-coming-soon-page-solution)
- Solution with ReactJs: [React-code](https://github.com/devcjoha/reactjs-base-apparel-coming-soon-page)
- Live Site URL: [Deploy](https://base-apparel-coming-soon-page-joha.netlify.app/)

## My process

### Built with

<p align="center">
<img src="./public/react.svg" alt="react" width="50px" />
 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<img src="./public/css.svg" alt="css" width="50px" />
 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<img src="./public/vite.svg" alt="vite" width="50px" />
 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<img src="./public/netlify.svg" alt="netlify" width="50px" />
 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
<img src="./public/github.svg" alt="github" width="50px" />
</p>

-   React (Component-based architecture)
-   Vite (Development and Bundling)
-   Functional Components and Hooks (useState)
-   CSS custom properties


### What I learned
This project served as a successful migration and React warm-up exercise, shifting the entire static HTML/CSS structure into a dynamic component tree.

**1. Component Composition and Responsibility:**
    The application was split into two key components to separate concerns:

- **BaseApparel Component:** Handles the entire static layout (logo, text, images, grid structure).

- **Email Component:** Manages all the interactive state, including the input value, validation logic, and error display.

**2. State Management with** 
- **useState:** I implemented form validation entirely using React state:

- The **email** state is bound to the input value (controlled component).

- The **isError** state toggles the visibility of the error message/icon and applies the error border class to the input.

- **The handleSubmit function** now declaratively manages the isError state based on the result of the Regex validation.

**3. CSS Integration and JSX Syntax:**
The project successfully integrated the original CSS, requiring meticulous conversion of all HTML class attributes to className within the React JSX files. Furthermore, I resolved layout issues by aligning the submit button using CSS to ensure smooth functionality without destabilizing the adjacent input field.

### Continued development

My future focus will be on:
Implementing a new Frontend Mentor project, "Conference Ticket Generator."



## Author

- Website - [Carla Johanna](https://github.com/devcjoha)
- Frontend Mentor - [@devcjoha](https://www.frontendmentor.io/profile/yourusername)
- X - [@CarlitaJohanna](https://www.x.com/carlitajohana)
