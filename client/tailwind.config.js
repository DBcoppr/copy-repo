import withMT from "@material-tailwind/react/utils/withMT";

export default withMT({
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    colors: {
      mildBlack: "#1B1B1B",
    },
    extend: {},
  },
  plugins: [],
});
