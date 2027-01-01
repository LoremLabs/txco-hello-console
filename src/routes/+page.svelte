<script>
  import { version } from '$app/environment';
</script>

<svelte:head>
  <title>Hello from Thanks, Computer</title>
</svelte:head>

<h1>Hello, world</h1>
{#if}

<p>
  A SvelteKit site, prerendered, and deployed to Thanks, Computer by a push to
  its repository. The repository holds no key: each deploy proves itself with
  a token GitHub signs for the run.
</p>

<p>Build: <code>{version}</code></p>
