<template>
  <div class="p-6">
    <h1 class="text-3xl font-bold mb-6 text-gray-800">Subordinados</h1>

    <div class="mvp">
      <h2>MVP DEL MES</h2>
      <div v-if="mvp" class="bg-yellow-100 p-4 rounded-lg shadow-md">
        <h3 class="text-xl font-semibold mb-2">{{ mvp.apellido }}</h3>
        <p>ID: {{ mvp.idEmpleado }}</p>
        <p>Oficio: {{ mvp.oficio }}</p>
        <p>Salario: {{ mvp.salario }}</p>
        <p>Director: {{ mvp.director }}</p>
      </div>
    </div>
    <div class="space-y-4">
      <div
        v-for="(subordinado, i) in subordinados"
        :key="i"
        class="bg-white shadow-lg rounded-xl p-5 border border-gray-200 hover:shadow-xl transition"
      >
        <EmpleadoComponent :subordinado="subordinado" @marcar-mvp="setMVP" />
      </div>
    </div>
  </div>
</template>

<script>
import EmpleadoService from "@/service/EmpleadoService";
import EmpleadoComponent from "./EmpleadoComponent.vue";

const empleadoService = new EmpleadoService();

export default {
  name: "SubordinadosComponent",
  data() {
    return {
      subordinados: [],
      mvp: null,
    };
  },
  components: {
    EmpleadoComponent,
  },
  mounted() {
    this.loadSubordinados();
  },
  methods: {
    loadSubordinados() {
      empleadoService.loadSubordinados().then((response) => {
        console.log("Subordinados loaded:", response);
        this.subordinados = response;
      });
    },
    setMVP(subordinado) {
      this.mvp = subordinado;
    },
  },
};
</script>

<style></style>
