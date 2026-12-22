# TangyCo Restaurant Website - Project Requirements

## 1. Project Overview

Build a complete restaurant website for TangyCo that allows customers to browse and search the menu, view product details, and filter products by category. The project will also include an administrative page for creating, updating, and deleting products and categories.

The initial administrator interface is intentionally public and does not require authentication. Firestore must allow public menu reads but deny unauthenticated writes. Live administrator mutations will be enabled after authentication and authorized administrator access are added in a future phase.

## 2. Technology Stack

- Vue 3
- Vite
- TypeScript
- Tailwind CSS
- Google Firebase
- Cloud Firestore as the application database
- Firebase configuration values supplied through environment variables
- Vitest for unit tests

## 3. Required Features

### 3.1 Menu and Product Browsing

- Display all available restaurant products.
- Show each product's name, description, category, and image.
- Display an appropriate empty state when no products are found.
- Present an accessible loading state while product or category data is loading.
- Display a clear, user-friendly error state when Firebase data cannot be loaded.

### 3.2 Search

- Provide a search input for finding products.
- Search product names and descriptions.
- Make searching work without requiring users to enter the entire name or description.
- Apply search in a case-insensitive manner.
- Combine search with the selected category filter.

### 3.3 Category Filtering

- Provide a category dropdown.
- Include an `All` option that displays products from every category.
- Load category options dynamically from Cloud Firestore rather than hardcoding categories.
- Combine the selected category with the search term.
- Update the displayed products immediately when search or category criteria change.

### 3.4 Product Details Modal

- Open a details modal when a customer clicks or activates a product.
- Display the product name, description, category, and image in the modal.
- Provide a clear way to close the modal.
- Support closing the modal with an explicit close control and the Escape key.
- Preserve keyboard focus and prevent background interaction while the modal is open.

### 3.5 Product Administration

Provide a CRUD interface for products:

- Create a product.
- Edit an existing product.
- Delete an existing product.
- Include the product name, description, category, and image URL in product create and edit forms.
- Load category choices for product forms from Cloud Firestore.
- Prevent saving a product with missing required fields or invalid data.
- Require confirmation before deleting a product.
- Update the displayed product list immediately after a successful create, update, or delete operation.
- Display loading, success, and error feedback for product operations.

### 3.6 Category Administration

Provide a CRUD interface for categories:

- Create a category.
- Edit an existing category.
- Delete an existing category.
- Prevent duplicate category names.
- Update category dropdowns immediately after category data changes.
- Require confirmation before deleting a category.
- Prevent or clearly warn against deleting a category that is referenced by a product.
- Display loading, success, and error feedback for category operations.

## 4. Cloud Firestore Requirements

### 4.1 Database Structure

- Use Cloud Firestore for all persistent product and category data.
- Store categories in a separate Firestore collection.
- Store products in a separate Firestore collection.
- Associate each product with a category using a stable category identifier rather than a hardcoded category name.
- Use consistent field names and data types across seeded data and application operations.

### 4.2 Firebase Configuration

- Keep Firebase configuration in environment variables.
- Do not commit Firebase credentials or sensitive configuration values to source control.
- Use a `.env` or Vite environment variable convention.
- Provide a safe example environment file that lists required variable names without real secrets.
- Initialize Firebase only once through a dedicated Firebase configuration module.
- Keep all Firestore access behind a service layer.
- Do not place Firestore API calls directly in Vue components.
- Handle missing or invalid environment configuration clearly.

### 4.3 Firestore Best Practices

- Validate data before writing it.
- Use Firestore document IDs for stable references.
- Centralize collection names and data mapping in the Firebase service layer.
- Use Firestore error handling that returns actionable application errors.
- Avoid loading or subscribing to data that is not needed.
- Use a local loading state for operations that are waiting on Firestore.
- Prevent duplicate writes and destructive actions while an operation is in progress.
- Apply Firestore security rules before exposing the application publicly.
- Allow public menu reads, but deny unauthenticated client writes.
- Keep live product and category mutations disabled until authenticated administrator access is implemented.
- Use the Firebase Emulator for local CRUD development and testing where needed.
- Re-evaluate rules when authentication is implemented.

## 5. Seed Data

Create the category collection with these categories:

- Entree
- Appetizer
- Dessert

Create 12 product records using the following image URLs:

| Product Name | Category | Image URL |
|---|---|---|
| Caprese | Appetizer | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Caprese.png |
| Bruschetta | Appetizer | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Bruschetta.png |
| Cacio e Pepe | Entree | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Cacio_e_Pepe.png |
| Cannoli | Dessert | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Cannoli.png |
| Focaccia | Appetizer | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Focaccia.png |
| Margherita Pizza | Entree | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Margherita_Pizza.png |
| Panna Cotta | Dessert | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Panna_Cotta.png |
| Pasta al Pomodoro | Entree | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Pasta_al_Pomodoro.png |
| Pesto Genovese | Entree | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Pesto_Genovese.png |
| Pesto Pizza | Entree | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Pesto_Pizza.png |
| Ravioli di Spinaci | Entree | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Ravioli_di_Spinaci.png |
| Tiramisu | Dessert | https://dotnetmasteryimages.blob.core.windows.net/copilot-tangyai-images/Tiramisu.png |

Each product must include a sensible description. Seed descriptions must be stored in Firestore and must not be hardcoded into the UI.

## 6. Tailwind CSS Requirements

- Use Tailwind CSS for the application's responsive layout and component styling.
- Use Tailwind utility classes consistently.
- Do not add a second primary UI framework for styling.
- Ensure the website is usable and visually consistent across mobile, tablet, and desktop screen sizes.
- Use Tailwind's configuration and build integration supported by the chosen Tailwind version and Vite setup.
- Keep custom CSS limited to styles that cannot be expressed cleanly with Tailwind utilities.

## 7. User Interface and Accessibility

- Use a clean, responsive restaurant-themed design.
- Include clear navigation between the customer menu and administrator areas.
- Use semantic HTML for headings, lists, buttons, forms, and dialogs.
- Provide text labels for form fields and search controls.
- Ensure all interactive elements are keyboard accessible.
- Provide visible keyboard focus indicators.
- Use accessible status and error messages.
- Use product images with meaningful alternative text.
- Keep modal and form controls usable on small screens.

## 8. Error and Loading States

- Show a loading spinner or skeleton while product and category data are loading.
- Show loading feedback while create, update, and delete operations are pending.
- Show an error message if products or categories cannot be loaded.
- Show an error message if a create, update, or delete operation fails.
- Keep existing data visible when possible instead of clearing the page during a refresh.
- Prevent duplicate submissions while operations are pending.

## 9. Validation and Data Rules

- Product name is required.
- Product description is required.
- Product category is required.
- Product image URL is required and must be a valid URL.
- Category name is required.
- Category names must be unique, ignoring case.
- Trim whitespace from text fields before saving.
- Display field-level validation feedback where applicable.

## 10. Testing Requirements

- Use Vitest as the test runner.
- Keep test files next to the units they cover and use the `*.test.ts` naming convention.
- Mock the Firebase service layer rather than mocking Firestore APIs directly.
- Test search behavior.
- Test category filtering.
- Test combined search and category filtering.
- Test form validation.
- Test data mapping and utility functions.
- Test loading and error states where practical.
- Assert rendered text or explicit values, not framework internals or snapshots.
- Test one behavior per test with descriptive behavior-oriented test names.

## 11. Deliverables

- A responsive Vue 3 customer-facing menu experience.
- A Tailwind CSS-styled user interface.
- Cloud Firestore integration for products and categories.
- Firebase environment variable configuration.
- Customer search and category filtering.
- Product details modal.
- Product CRUD page.
- Category CRUD page.
- Seed script or repeatable seed process for the initial categories and products.
- Loading, empty, success, and error states.
- Unit tests for application behavior and data utilities.
- Production build that compiles without errors.

## 12. Acceptance Criteria

- The application loads products and categories from Cloud Firestore.
- Tailwind CSS is installed and used by the application.
- Firebase configuration is not hardcoded or committed to source control.
- Search matches product names and descriptions.
- The category dropdown includes `All` and categories loaded from Firestore.
- Selecting a product opens an accessible details modal.
- The customer page handles loading and Firebase errors.
- Product and category CRUD operations are implemented behind the Firestore service layer and can be tested with service mocks or the Firebase Emulator.
- Unauthenticated clients cannot write to live Cloud Firestore; enable live CRUD only after authenticated administrator access is added.
- Product forms load category choices from Firestore.
- Duplicate category names are rejected.
- Seed data includes all 12 specified products and their appropriate categories.
- The application is responsive and usable on mobile and desktop.
- The production build succeeds.

## 13. Future Authentication Phase

- Add Firebase Authentication and restrict the administrator interface to authorized users.
- Update Firestore rules to allow writes only to authorized administrators.
- Enable live product and category CRUD after the authorization rules are deployed and verified.
