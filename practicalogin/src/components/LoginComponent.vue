<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="w-full max-w-sm bg-white shadow-xl rounded-2xl p-8">
      <h1 class="text-2xl font-bold text-center mb-6">Login</h1>

      <form
      @submit.prevent="login"
      class="space-y-4" >
        <div>
          <label class="block mb-1 text-gray-700 font-medium">Username</label>
          <input 
            type="text" 
            v-model="user.userName"
            placeholder="Enter your username"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label class="block mb-1 text-gray-700 font-medium">Password</label>
          <input 
            type="password" 
            v-model="user.password"
            placeholder="********"
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button 
          type="submit" 
          class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold shadow"
        >
          Login
        </button>
      </form>
    </div>
  </div>
</template>

<script>
import LoginService from '@/service/LoginService';


const loginService =  new LoginService();

export default {
  name: 'LoginComponent',
  data() {
    return {
       user: {
        userName: '',
        password: ''
       }
    }
  },
  methods: {
    login() {
        loginService.loadLogin(this.user).then(response => {
            console.log('Login successful:', response);
            let token = localStorage.getItem('token');
            console.log('Stored token:', token);
            this.$router.push('/perfil');
        }).catch(error => {
            console.error('Login failed:', error);
        });
    }
  }
}
</script>

<style>
</style>
