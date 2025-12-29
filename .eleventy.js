export default function (eleventyConfig) {
  // Use 'passthroughCopy' to move the generated file
  eleventyConfig.addPassthroughCopy("./src/styles.css");
  eleventyConfig.addPassthroughCopy("./src/images");
  
  // Important: Tells 11ty to watch the CSS file for changes
  eleventyConfig.addWatchTarget("./src/styles.css");

  return {
    dir: {
      input: "src",
      output: "dist",
    },
  };
}