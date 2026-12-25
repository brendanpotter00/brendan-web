// eslint-plugin-react-hooks ships no types of its own.
declare module "eslint-plugin-react-hooks" {
  import type { ESLint, Linter } from "eslint";

  const plugin: ESLint.Plugin & {
    configs: { recommended: { rules: Linter.RulesRecord } };
  };
  export default plugin;
}
