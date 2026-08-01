import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export for GitHub Pages / Vercel
  output: 'export',

  // Support MDX file extensions as pages
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],

  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },

  // Optional: Set basePath for GitHub Pages subpath deployment
  // Uncomment and set to your repo name if deploying to username.github.io/repo-name/
  // basePath: '/archlab-flashcards',
};

const withMDX = createMDX({
  extension: /\.mdx?$/,
  // Add remark/rehype plugins here in the future
  // options: {
  //   remarkPlugins: [],
  //   rehypePlugins: [],
  // },
});

export default withMDX(nextConfig);
