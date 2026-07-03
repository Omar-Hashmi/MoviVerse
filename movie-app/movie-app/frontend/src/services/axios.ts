import { movieApi, authApi } from "./api";

// This file is now used to export the API instances.
// This makes it easy to switch between them without refactoring all your components.

// For movie browsing, use `movieApi`.
// For login, signup, user profile, etc., use `authApi`.

// Default export for backward compatibility if needed, but named exports are clearer.
export default movieApi;
export { movieApi, authApi };