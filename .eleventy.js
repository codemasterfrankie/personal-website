import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

export default function (eleventyConfig) {

	eleventyConfig.addPassthroughCopy({ "src/public": "/"});
	eleventyConfig.addPlugin(eleventyImageTransformPlugin);
	eleventyConfig.addShortcode('excerpt', (post, max = 500) => extractExcerpt(post));

	function extractExcerpt(post, max) { // max string length = 100 characters
		if(!post.templateContent) return '';

			const firstP = post.templateContent.split('</p>')[0]; // first paragraph of post
			const text = firstP.replace(/<[^>]*>/g, '').trim(); // regex
			if (text.length <= max) return `<p>${text}</p>`;

			return `<p class="blurb">${text.slice(0, text.lastIndexOf(' ', max))} ...</p>`;
	}
	// collection of posts tagged "posts", newest first
	eleventyConfig.addCollection("post", function(collectionApi) {
		return collectionApi.getFilteredByTag("post").sort((a, b) => {
			return b.date - a.date;
		});
	});

	// for timezone of blog post dates
	eleventyConfig.setLiquidOptions({
		timezoneOffset: 0, // puts all dates in UTC
	});

	return {
		passthroughFileCopy: true,
		dir: {
			input: "src",
			output: "_site",
		}
	}
	// this tells eleventy to look for folder named css and copy it through to output folder
	// aka _site

};


