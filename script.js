// DATOS REALES (desde Spark)

const totalClientes = 45211;
const conversionSi = 5289;
const conversionNo = 39922;

// cálculo automático de tasa
const conversion = ((conversionSi / totalClientes) * 100).toFixed(2);

// Estado civil
const maritalLabels = ["Casado", "Divorciado", "Soltero"];
const maritalData = [27214, 5207, 12790];

// Duración promedio
const durationLabels = ["No", "Sí"];
const durationData = [221.18, 537.29];

// Insertar métricas en tabla
document.getElementById("totalClientes").innerText = totalClientes;
document.getElementById("conversion").innerText = conversion + "%";

// Gráfico 1: Conversión
new Chart(document.getElementById("conversionChart"), {
    type: "pie",
    data: {
        labels: ["No", "Sí"],
        datasets: [{
            data: [conversionNo, conversionSi]
        }]
    }
});

// Gráfico 2: Estado civil
new Chart(document.getElementById("maritalChart"), {
    type: "bar",
    data: {
        labels: maritalLabels,
        datasets: [{
            label: "Clientes",
            data: maritalData
        }]
    }
});

// Gráfico 3: Duración promedio
new Chart(document.getElementById("durationChart"), {
    type: "bar",
    data: {
        labels: durationLabels,
        datasets: [{
            label: "Duración promedio (segundos)",
            data: durationData
        }]
    }
});