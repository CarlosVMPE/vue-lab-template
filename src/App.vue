<template>
  <main style="max-width: 720px; margin: 2rem auto; font-family: system-ui, sans-serif;">
    <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
      <h1>Gestor de Tareas</h1>
      <nav style="display: flex; gap: 1rem;">
        <RouterLink :to="{ name: 'tasks' }">Tareas</RouterLink>
      </nav>
    </header>

    <RouterView />
  </main>
</template>