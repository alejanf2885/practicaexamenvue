<template>
   <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p class="text-lg font-semibold text-gray-800">
              {{ subordinado.apellido }}
            </p>
            <p class="text-sm text-gray-600">
              ID: <span class="font-medium">{{ subordinado.idEmpleado }}</span>
            </p>
            
          </div>

          <div class="mt-3 sm:mt-0">
            <span
              class="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700 font-medium"
            >
              {{ subordinado.oficio }}
            </span>
          </div>
        </div>

        <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <p class="text-gray-700">
            💰 Salario:
            <span class="font-semibold">{{ subordinado.salario }}</span>
          </p>

          <p class="text-gray-700">
            👨‍💼 Director:
            <span class="font-semibold">{{ subordinado.director }}</span>
          </p>
        </div>
        <button @click="marcarMVP">MVP</button>
</template>

<script>
export default {
  name: "EmpleadoComponent",
  props: ["subordinado"],
  methods: {
    marcarMVP() {
        this.$emit('marcar-mvp', this.subordinado);
    }
  }
};
</script>

<style></style>
