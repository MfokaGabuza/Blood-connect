document.addEventListener('DOMContentLoaded', () => {
    // Handle form submission on donate.html
    const form = document.getElementById('donationForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
        });
    }
});


// Setup donation chart on donor-stats.html
document.addEventListener('DOMContentLoaded', () => {
  // Handle form submission on donate.html
  const form = document.getElementById('donationForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
    });
  }

  // Setup donation chart on donor-stats.html
  const donationChart = document.getElementById('donationChart');
  if (donationChart) {
    new Chart(donationChart, {
      type: 'bar',
      data: {
        labels: [ '2017' , '2018' , '2019', '2020', '2021', '2022', '2023', '2024' , '2025'],
        datasets: [{
          label: 'Donations',
          data: [1, 2 , 3 , 1 , 3, 2, 5, 4 , 5], 
          backgroundColor: '#c62828'
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            stepSize: 1
          }
        }
      }
    });
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('donationForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('Your donation has been scheduled successfully! 🎉');
      form.reset();
    });
  }

  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    const donationsThisYear = 3;
    const goal = 6;
    const percent = (donationsThisYear / goal) * 100;
    progressBar.style.width = `${percent}%`;
    progressBar.textContent = `${donationsThisYear} / ${goal} Donations`;
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('donationForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // Simulate save logic (can be replaced with backend/API)
      window.location.href = "confirmationPage.html";
    });
  }

  const progressBar = document.getElementById('progressBar');
  if (progressBar) {
    const donationsThisYear = 5;
    const goal = 7;
    const percent = (donationsThisYear / goal) * 100;
    progressBar.style.width = `${percent}%`;
    progressBar.textContent = `${donationsThisYear} / ${goal} Donations`;
  }
});


