const path = require("path");

module.exports = function (eleventyConfig) {
  const modules_path_rel = path.join(__dirname, "../modules/*/man_page.md");
  const modules_path = "src/modules/[a-z]*/man_page.md";
  console.log(modules_path_rel);
  // Add CSS
  eleventyConfig.addPassthroughCopy("./src/dev_manual_styles.css");

  eleventyConfig.addCollection("modules", async (collectionApi) => {
    // return collectionApi.getFilteredByGlob(["module*/man_page.md"]);
    return collectionApi.getFilteredByGlob(modules_path).sort((a, b) => {
      return a.inputPath.localeCompare(b.inputPath);
    });
  });

  eleventyConfig.addCollection("rModules", async (collectionApi) => {
    // return collectionApi.getFilteredByGlob(["module*/man_page.md"]);
    return collectionApi.getFilteredByGlob(modules_path_rel).sort((a, b) => {
      return a.inputPath.localeCompare(b.inputPath);
    });
  });

  return {
    dir: {
      input: "src",
      output: "public",
    },
    markdownTemplateEngine: "njk",
  };
};
