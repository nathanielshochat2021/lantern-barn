// Collect all document schemas. Import this array into your Studio config:
//   import { schemaTypes } from "./schemas";
//   export default defineConfig({ schema: { types: schemaTypes }, ... })
import siteSettings from "./siteSettings";
import event from "./event";
import product from "./product";

export const schemaTypes = [siteSettings, event, product];
