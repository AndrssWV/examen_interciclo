<template>
  <div class="estudiante-panel">
    <header>
      <h1>Sistema de Reservas</h1>
    </header>

    <section>
      <h2>Reservar alojamiento</h2>
      <form @submit.prevent="guardar">
        <p>Codigo</p>
        <input v-model="form.codigo" type="text" required />
        <br/>
        <p>Huesped</p>
        <input v-model="form.huesped" type="text" required />
        <br/>
        <p>Alojamiento</p>
        <input v-model="form.alojamiento" type="text" required />
        <br/>
        <p>Noches</p>
        <input v-model="form.noches" type="number" required />
        <br/>
        <p>Tarifa</p>
        <input v-model="form.tarifa" type="number" required/>
        <br/>
        <button type="submit">Reservar</button>
      </form>
      <p v-if="mensajeC">{{ mensajeC }}</p>
    </section>
  </div>

  <section>
    <h2>Reservas</h2>
    <p v-if="mensajeL" class="info">{{ mensajeL }}</p>
    <table>
      <thead>
        <tr>
          <th>Codigo</th>
          <th>Huesped</th>
          <th>Alojamiento</th>
          <th>Noches</th>
          <th>Tarifa/noche</th>
          <th>Total</th>
          <th>Cod. Confirmacion</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="r in reservas" :key="r.codigo" >
          <td>{{ r.codigo }}</td>
          <td>{{ r.huesped }}</td>
          <td>{{ r.alojamiento }}</td>
          <td>{{ r.noches }}</td>
          <td>{{ r.tarifa_noche }}</td>
          <td><strong>{{ r.total }}</strong></td>
          <td>{{ r.codigo_confirmacion }}</td>
        </tr>
      </tbody>
    </table>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { reservaService } from '@/services/api';

const reservas = ref([]);
const mensajeC = ref('');
const mensajeL = ref('');

async function cargar() {
  reservas.value = await reservaService.listar();
}

const form = ref({
  codigo: '',
  huesped: '',
  alojamiento: '',
  noches: 1,
  tarifa: 0,
});

async function guardar() {
  mensajeC.value = '';
  try {
    await reservaService.crear(form.value);
    mensajeC.value = 'Reserva confirmada automáticamente (estado: Aprobada).';
    guardar();
  } catch (e) {
    mensajeC.value = `Error: ${e.message}`;
  }
}

onMounted(cargar);
defineExpose({ cargar })
</script>