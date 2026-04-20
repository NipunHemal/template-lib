import rootConfig from "../tailwind.config";

export default {
  ...rootConfig,
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../src/**/*.{js,ts,jsx,tsx,mdx}",
    ...(rootConfig.content ?? []),
  ],
};
