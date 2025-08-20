// Gráfica de barras
const ctxBar = document.getElementById('barChart').getContext('2d');
new Chart(ctxBar, {
  type: 'bar',
  data: {
    labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'],
    datasets: [{
      label: 'Producción',
      data: [500, 700, 800, 650, 900],
      backgroundColor: 'rgba(45, 106, 79, 0.7)',
      borderColor: '#2d6a4f',
      borderWidth: 2
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false }
    }
  }
});

// Gráfica de pastel
const ctxPie = document.getElementById('pieChart').getContext('2d');
new Chart(ctxPie, {
  type: 'pie',
  data: {
    labels: ['Jabón', 'Aceite corporal', 'Shampoo'],
    datasets: [{
      data: [40, 35, 25],
      backgroundColor: ['#95d5b2', '#2d6a4f', '#74c69d']
    }]
  }
});

// Gráfica de líneas
const ctxLine = document.getElementById('lineChart').getContext('2d');
new Chart(ctxLine, {
  type: 'line',
  data: {
    labels: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo'],
    datasets: [{
      label: 'Ventas',
      data: [200, 400, 600, 550, 750],
      fill: true,
      borderColor: '#2d6a4f',
      backgroundColor: 'rgba(45,106,79,0.3)',
      tension: 0.3
    }]
  }
});
