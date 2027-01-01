<script>
  let { children } = $props();
</script>

<nav>
  <a href="/">Home</a>
  <a href="/about">About</a>
</nav>

<main>
  {@render children()}
</main>

<style>
  :global(body) {
    margin: 0 auto;
    max-width: 40rem;
    padding: 2rem 1rem;
    font-family: system-ui, sans-serif;
    line-height: 1.5;
  }
  nav {
    display: flex;
    gap: 1rem;
    margin-bottom: 2rem;
  }
</style>
