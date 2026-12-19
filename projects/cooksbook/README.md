# Cooksbook

**Java Servlets · JSP · JDBC · CSS**  
University of Louisville graduate software project, 2022

Cooksbook is a recipe-sharing web application I developed as a graduate project. The goal was to turn several pages and database operations into a workflow for browsing recipes, adding or editing entries, and managing ingredients.

## How it worked

- **Views:** JSP pages provided the welcome screen, the recipe form, and the ingredient form. A shared stylesheet kept their appearance consistent.
- **Requests:** Java servlets received form submissions and routed users between screens.
- **Persistence:** Controllers handled create, read, update, and delete operations through pooled JDBC connections.

## Selected original source

- [Recipe form](source/recipeservlet.jsp)
- [Ingredient form](source/ingredientservlet.jsp)
- [Welcome view](source/welcomeservlet.jsp)
- [Shared stylesheet](source/Cooksbook.css)

This is a source excerpt, not a hosted or runnable application. The full submission, binaries, database, server configuration, and account-handling code are not included.
