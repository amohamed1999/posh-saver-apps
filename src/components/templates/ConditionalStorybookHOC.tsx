export default function ConditionalStorybookHOC(
  RootLayout: () => JSX.Element | null
) {
  if (process.env.EXPO_PUBLIC_STORYBOOK_ENABLED === "true") {
    return require("../../../.storybook").default;
  }

  return RootLayout;
}
