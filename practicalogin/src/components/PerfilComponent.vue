<template>
  <div class="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
    <h2 class="text-2xl font-semibold mb-6 text-gray-800">Perfil</h2>

    <div v-if="empleado" class="space-y-3">
      <p class="text-gray-700">
        <strong class="font-medium text-gray-900">ID:</strong> {{ empleado.idEmpleado }}
      </p>
      <p class="text-gray-700">
        <strong class="font-medium text-gray-900">Apellido:</strong> {{ empleado.apellido }}
      </p>
      <p class="text-gray-700">
        <strong class="font-medium text-gray-900">Oficio:</strong> {{ empleado.oficio }}
      </p>
      <p class="text-gray-700">
        <strong class="font-medium text-gray-900">Salario:</strong> {{ empleado.salario }}
      </p>
      <p class="text-gray-700">
        <strong class="font-medium text-gray-900">Director:</strong> {{ empleado.director }}
      </p>
    </div>

    <div v-else class="text-gray-500 italic text-center">
      Cargando perfil...
    </div>
  </div>
</template>

<script>
import EmpleadoService from "@/service/EmpleadoService";

const empleadoService = new EmpleadoService();

export default {
  name: "PerfilComponent",
  data() {
    return {
      empleado: null,
    };
  },
  methods: {
    loadEmpleadoPerfil() {
      empleadoService.loadPerfilEmpleado().then((empleado) => {
        this.empleado = empleado;
      });
    },
  },
  mounted() {
    this.loadEmpleadoPerfil();
  },
};
</script>

<style></style>
