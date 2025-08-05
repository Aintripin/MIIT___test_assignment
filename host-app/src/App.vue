<template>
  <div id="app-container">
    <header>
      <nav>
        <RouterLink to="/page1">Page 1</RouterLink>
        <RouterLink to="/page2">Page 2</RouterLink>
        <RouterLink to="/page3">Page 3</RouterLink>
      </nav>
    </header>
    <main>
      <RouterView />
    </main>
  </div>
</template>

<style>
/* Global styles */
body {
  margin: 0;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
}

#app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

header {
  background-color: #fff;
  padding: 15px 30px;
  box-shadow: 0 2px 4px rgba(0,0,0,.1);
  border-bottom: 1px solid #eaecef;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 1000;
  box-sizing: border-box;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
  margin: 0 15px;
  font-size: 1.1em;
}

nav a.router-link-exact-active {
  color: #42b983;
}

main {
  padding: 20px;
  text-align: center;
  margin-top: 70px; /* To offset for the fixed header */
}
</style>
