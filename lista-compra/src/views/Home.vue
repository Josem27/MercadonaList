<script lang="ts" setup>
import { ref, watch, onMounted } from 'vue';
import { useRouter } from 'vue-router';

interface ListaCompra {
  id: number;
  nombre: string;
  itemsCount: number;
  items: string[];
}

const STORAGE_KEY = 'mis_listas_compra';

const listas = ref<ListaCompra[]>([]);
const contadorNombres = ref(1);

const editandoId = ref<number | null>(null);
const nombreEditando = ref('');
const router = useRouter();

// --- Cargar todas las listas ---
function cargarListas() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    listas.value = JSON.parse(data) as ListaCompra[];
    if (listas.value.length > 0) {
      contadorNombres.value = Math.max(...listas.value.map(l => l.id)) + 1;
    }
  }
}

// --- Guardar todas las listas ---
function guardarListas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listas.value));
}

// --- Crear nueva lista ---
function crearNuevaLista() {
  const nuevoId = contadorNombres.value++;
  listas.value.push({ id: nuevoId, nombre: `Nueva lista ${nuevoId}`, itemsCount: 0, items: [] });
}

// --- Eliminar lista ---
function eliminarLista(id: number) {
  if (confirm('¿Estás seguro de que quieres eliminar esta lista?')) {
    listas.value = listas.value.filter(lista => lista.id !== id);
  }
}

// --- Funciones para editar ---
function empezarEdicion(lista: ListaCompra) {
  editandoId.value = lista.id;
  nombreEditando.value = lista.nombre;
}

function guardarEdicion(lista: ListaCompra) {
  if (nombreEditando.value.trim() !== '') {
    lista.nombre = nombreEditando.value.trim();
  }
  editandoId.value = null;
}

// --- Ir al detalle ---
function irADetalle(id: number) {
  router.push(`/lista/${id}`);
}

watch(listas, guardarListas, { deep: true });

onMounted(cargarListas);
</script>

<template>
  <div class="container">
    <h1>Mis listas de la compra</h1>
    <ul class="listas">
      <li v-for="lista in listas" :key="lista.id" class="lista-item">
        <div class="info-lista" @click="irADetalle(lista.id)">
          <template v-if="editandoId === lista.id">
            <input 
              v-model="nombreEditando" 
              @keyup.enter="guardarEdicion(lista)" 
              @blur="guardarEdicion(lista)" 
              class="input-edit" 
              autofocus
            />
          </template>
          <template v-else>
            <strong>{{ lista.nombre }}</strong>
          </template>
          <span class="articulos">{{ lista.itemsCount }} artículos</span>
        </div>

        <div class="acciones">
          <button class="btn-editar" @click.stop="empezarEdicion(lista)" aria-label="Editar lista">✏️</button>
          <button class="btn-eliminar" @click.stop="eliminarLista(lista.id)" aria-label="Eliminar lista">
            &times;
          </button>
        </div>
      </li>
    </ul>

    <button class="btn-float" @click="crearNuevaLista" aria-label="Crear nueva lista">+</button>
  </div>
</template>