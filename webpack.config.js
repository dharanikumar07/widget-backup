const path = require("path");

module.exports = {
  entry: {
    yuko: "./src/yuko.ts"
  },
  module: {
    rules: [
      {
        test: /\.ts$/, // Use ts-loader for TypeScript files
        use: "ts-loader",
        exclude: /node_modules/,
      },
    ],
  },
  resolve: {
    extensions: [".ts", ".js"], // Resolve these extensions
  },
  output: {
    filename: "js/[name].js", // [name] will be replaced by entry point name (app1, app2)
    path: path.resolve(__dirname, "../resources"),
  },
  watch: true,
};
