import { environment } from "@/environments/enviroment";
import axios from "axios";

export default class EmpleadoService {
  loadPerfilEmpleado() {
    return new Promise((resolve) => {
      let request = "api/Empleados/PerfilEmpleado";
      let url = environment.url + request;
      let token = localStorage.getItem("token");
      let empleado;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          empleado = response.data;

          resolve(empleado);
        })
        .catch((error) => {
          console.error("There was an error!", error);
        });
    });
  }

  loadSubordinados() {
     return new Promise((resolve) => {
      let request = "api/Empleados/Subordinados";
      let url = environment.url + request;
      let token = localStorage.getItem("token");
      let empleado;
      axios
        .get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((response) => {
          empleado = response.data;

          resolve(empleado);
        })
        .catch((error) => {
          console.error("There was an error!", error);
        });
    });
  }
}
