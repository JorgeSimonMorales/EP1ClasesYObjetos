// CLASE ALUMNO
class Alumno {
  constructor(nombre, edad, carrera, semestre) {
    this.nombre = nombre;
    this.edad = edad;
    this.carrera = carrera;
    this.semestre = semestre;
  }

  mostrarDatos() {
    console.log("Nombre:", this.nombre);
    console.log("Edad:", this.edad);
    console.log("Carrera:", this.carrera);
    console.log("Semestre:", this.semestre);
  }
}

const alumno1 = new Alumno("Jorge Simon Morales", 35, "Turismo", 1);

alumno1.mostrarDatos();

// CLASE BANDA MUSICAL
class BandaMusical {
  constructor(nombre, genero, integrantes, discos) {
    this.nombre = nombre;
    this.genero = genero;
    this.integrantes = integrantes;
    this.discos = discos;
  }

  mostrarInfo() {
    console.log("Nombre de la banda:", this.nombre);
    console.log("Género musical:", this.genero);
    console.log("Número de integrantes:", this.integrantes);
    console.log("Discos publicados:", this.discos);
  }

  listarDiscos() {
    console.log("Lista de discos:");
    for (let i = 0; i < this.discos.length; i++) {
      console.log("-", this.discos[i]);
    }
  }
}

const bandaFavorita = new BandaMusical("Linkin Park", "Rock Alternativo", 6, [
  "Hybrid Theory",
  "Meteora",
  "Minutes to Midnight",
]);

bandaFavorita.mostrarInfo();
bandaFavorita.listarDiscos();

// CLASE PERRO
class Perro {
  constructor(nombre, raza, edad, color) {
    this.nombre = nombre;
    this.raza = raza;
    this.edad = edad;
    this.color = color;
  }

  mostrarDatos() {
    console.log("Nombre:", this.nombre);
    console.log("Raza:", this.raza);
    console.log("Edad:", this.edad);
    console.log("Color:", this.color);
  }

  ladrar() {
    console.log("Guau guau!");
  }
}

const perroFamoso = new Perro("Lipigas", "Quiltro", 5, "Blanco");

perroFamoso.mostrarDatos();
perroFamoso.ladrar();
