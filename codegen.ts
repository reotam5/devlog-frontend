import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  overwrite: true,
  schema: "http://localhost:3000/graphql",
  documents: ["src/**/*.{ts,tsx}"],
  generates: {
    "src/helpers/graphql/generated/": {
      preset: "client",
      config: {
        useTypeImports: true,
        enumsAsTypes: true,
      },
      plugins: [],
    },
  },
};

export default config;
