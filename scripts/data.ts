import { validateData, environment } from "../src/quality";
const env = environment(process.env);
const errors = validateData(
  env.production || process.argv.includes("--production"),
  env.origin,
);
if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    "Catalogue, routes, packages and public contact configuration validated.",
  );
