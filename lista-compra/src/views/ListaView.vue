<script lang="ts" setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';

interface ListaCompra {
  id: number;
  nombre: string;
  items: string[];
}

const STORAGE_KEY = 'mis_listas_compra';
const route = useRoute();
const router = useRouter();
const lista = ref<ListaCompra | null>(null);
const nuevoItem = ref('');

function cargarLista() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    const listas = JSON.parse(data) as ListaCompra[];
    const id = Number(route.params.id);
    const encontrada = listas.find(l => l.id === id) || null;
    if (encontrada) {
      if (!encontrada.items) encontrada.items = [];
      lista.value = encontrada;
    }
  }
}

function guardarLista() {
  if (!lista.value) return;
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    let listas = JSON.parse(data) as ListaCompra[];
    listas = listas.map(l => (l.id === lista.value!.id ? lista.value! : l));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listas));
  }
}

function agregarItem() {
  if (nuevoItem.value.trim() !== '' && lista.value) {
    lista.value.items.push(nuevoItem.value.trim());
    nuevoItem.value = '';
    guardarLista();
  }
}

function eliminarItem(index: number) {
  if (lista.value) {
    lista.value.items.splice(index, 1);
    guardarLista();
  }
}

onMounted(cargarLista);
</script>

<template>
  <div class="container" v-if="lista">
    <h1>{{ lista.nombre || 'Lista sin nombre' }}</h1>

    <div class="form">
      <input v-model="nuevoItem" placeholder="Nuevo artículo" @keyup.enter="agregarItem" />
      <button @click="agregarItem">Añadir</button>
    </div>

    <ul class="items">
      <li v-for="(item, index) in lista.items" :key="index">
        {{ item }}
        <button @click="eliminarItem(index)">❌</button>
      </li>
    </ul>

    <button @click="router.push('/')">⬅ Volver</button>
  </div>
  <div v-else>
    <p>Lista no encontrada.</p>
  </div>
</template>