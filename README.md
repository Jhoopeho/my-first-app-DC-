**Server and Client Components**

1. **Which of your files are Client Components, and why?**

   `app/projects/project-search.tsx`, `app/projects/[slug]/favorite-button.tsx`, `app/projects/error.tsx`, and `components-demo/like-button.tsx` are Client Components. They need typing, clicks, or a retry button to work.

2. **Why is your `/projects` page not a Client Component?**

   The `/projects` page gets the project list and displays it. It does not need typing or clicks, so it can stay on the server.

3. **How does the list get from the server page to the search box?**

   The page passes the project list to the search box as a prop. The search box filters the list as I type.