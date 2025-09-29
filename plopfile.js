const screenPlopGeneratorObject = {
  description: "Create a screen",
  prompts: [
    {
      type: "input",
      name: "name",
      message: "What is this screen's name?",
    },
  ],
  actions: [
    {
      type: "add",
      path: "src/components/pages/{{capitallizeComponentName name}}/index.tsx",
      templateFile: "templates/Screen.tsx.hbs",
    },
    {
      type: "add",
      path: "src/components/pages/{{capitallizeComponentName name}}/styles.ts",
      templateFile: "templates/Styles.ts.hbs",
    },
  ],
};

const componentPlopGeneratorObject = {
  description: "Create a component",
  prompts: [
    {
      type: "input",
      name: "name",
      message: "What is this component's name?",
    },
    {
      type: "list",
      name: "type",
      message: "What is component type?",
      choices: ['atoms', 'molecules', 'organisms']
    },
  ],
  actions: [
    {
      type: "add",
      path: "src/components/{{type}}/{{capitallizeComponentName name}}/index.tsx",
      templateFile: "templates/Component.tsx.hbs",
    },
    {
      type: "add",
      path: "src/components/{{type}}/{{capitallizeComponentName name}}/styles.ts",
      templateFile: "templates/Styles.ts.hbs",
    },
    {
      type: "add",
      path: "src/components/{{type}}/{{capitallizeComponentName name}}/types.ts",
      templateFile: "templates/Types.ts.hbs",
    },
    {
      type: "add",
      path: "src/components/{{type}}/{{capitallizeComponentName name}}/index.stories.tsx",
      templateFile: "templates/Storybook.tsx.hbs",
    },
  ],
};

const createI18nKey = {
  description: "Create a traslation in i18n folder",
  prompts: [
    {
      type: "input",
      name: "key",
      message: "What is the translation key?",
    },
    {
      type: "input",
      name: "en",
      message: "What is the english value?",
    },
    {
      type: "input",
      name: "ar",
      message: "What is the arabic value?",
    },
  ],
  actions: [
    {
      type: "modify",
      path: "src/i18n/en.json",
      pattern: `"\n}`,
      templateFile: "templates/i18n.en.json.hbs",
    },
    {
      type: "modify",
      path: "src/i18n/ar.json",
      pattern: `"\n}`,
      templateFile: "templates/i18n.ar.json.hbs",
    },
  ],
};

const toCapitalize = (string) => {
  if (!string) return "";
  return string.charAt(0).toUpperCase() + string.slice(1);
};

module.exports = function (plop) {
  plop.setGenerator("component", componentPlopGeneratorObject);
  plop.setGenerator("c", componentPlopGeneratorObject);

  plop.setGenerator("screen", screenPlopGeneratorObject);
  plop.setGenerator("s", screenPlopGeneratorObject);

  plop.setGenerator("i18n", createI18nKey);

  plop.setHelper("extractName", (fullName) => {
    const parts = fullName.split("/");
    const lastPart = parts[parts.length - 1];

    return toCapitalize(lastPart) || toCapitalize(fullName);
  });

  plop.setHelper("capitallizeComponentName", (fullPath) => {
    const parts = fullPath.split("/");
    if (parts?.length > 0) {
      const lastPart = parts[parts.length - 1];
      const remainingParts = parts.slice(0, parts.length - 1);
      const resultName = [...remainingParts, toCapitalize(lastPart)].join("/");
      return resultName;
    } else {
      return toCapitalize(fullPath);
    }
  });

  plop.setHelper("preCurly", (t) => `{${t}}`);
};
