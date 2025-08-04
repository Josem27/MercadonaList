<script lang="ts" setup>
import { ref, watch, onMounted } from 'vue';

interface ListaCompra {
  id: number;
  nombre: string;
  itemsCount: number;
}

const STORAGE_KEY = 'mis_listas_compra';

const listas = ref<ListaCompra[]>([]);
const contadorNombres = ref(1);

function cargarListas() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    listas.value = JSON.parse(data);
    if (listas.value.length > 0) {
      const maxId = Math.max(...listas.value.map(l => l.id));
      contadorNombres.value = maxId + 1;
    }
  }
}

function guardarListas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listas.value));
}

function crearNuevaLista() {
  const nuevoId = contadorNombres.value++;
  listas.value.push({ id: nuevoId, nombre: `Nueva lista ${nuevoId}`, itemsCount: 0 });
}

function eliminarLista(id: number) {
  if (confirm('¿Estás seguro de que quieres eliminar esta lista?')) {
    listas.value = listas.value.filter(lista => lista.id !== id);
  }
}

watch(listas, guardarListas, { deep: true });

onMounted(cargarListas);
</script>

<template>
  <div class="container">
    <h1>Mis listas de la compra</h1>
    <ul class="listas">
      <li v-for="lista in listas" :key="lista.id" class="lista-item">
        <div class="info-lista">
          <strong>{{ lista.nombre }}</strong>
          <span>{{ lista.itemsCount }} artículos</span>
        </div>
        <button class="btn-eliminar" @click="eliminarLista(lista.id)" aria-label="Eliminar lista">
          &times;
        </button>
      </li>
    </ul>

    <button class="btn-float" @click="crearNuevaLista" aria-label="Crear nueva lista">+</button>
  </div>
</template>

<style scoped>
.container {
  max-width: 480px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

h1 {
  text-align: center;
  margin-bottom: 1.5rem;
}

.listas {
  list-style: none;
  padding: 0;
}

.lista-item {
  background: #457c51;
  margin-bottom: 1rem;
  padding: 1rem;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 1px 1px 5px #ddd;
}

.info-lista {
  display: flex;
  flex-direction: column;
}

/* Botón eliminar */
.btn-eliminar {
  background: transparent;
  border: none;
  color: #e02424;
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0 0.25rem;
  transition: color 0.2s ease;
  line-height: 1;
}

.btn-eliminar:hover {
  color: #a01616;
}

/* Botón + flotante */
.btn-float {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  width: 56px;
  height: 90px;
  border-radius: 50%;
  font-size: 2.5rem;
  background-color: #3b82f6;
  color: white;
  border: none;
  cursor: pointer;
  box-shadow: 0 3px 8px rgba(0,0,0,0.2);

  /* Centrar el "+" */
  display: flex;
  justify-content: center;
  align-items: center;

  transition: background-color 0.2s ease;
}

.btn-float:hover {
  background-color: #2563eb;
}
</style>