import adapter from '@txco/svelte-adapter-thankscomputer';

/** @type {import('@sveltejs/kit').Config} */
export default {
  kit: {
    // Writes the site as a Web ABI build in txco-web/, which the deploy
    // workflow uploads. 200.html is the shell for a page no file has.
    adapter: adapter({ out: 'txco-web', fallback: '200.html' }),
    // In a workflow the build is named for its commit, so the page can say
    // which commit it is. Locally SvelteKit's default (the time) stands.
    version: process.env.GITHUB_SHA ? { name: process.env.GITHUB_SHA } : {}
  }
};
