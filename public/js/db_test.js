async function fetch_data() {
  try {
    const response = await fetch('/api/db_test', {
      method: 'GET', 
      headers: {
        'Content-Type': 'application/json', 
      }
    });

    const result = await response.json();

    if (response.status == 200) {
      return result;
    } else {
      console.log("error");
    }
  } catch (error) {
    console.log("DB Error");
  }
}

function display_data(data) {
  var table = document.getElementById("data_table");

  if (!data || !Array.isArray(data)) {
    console.log("Invalid data");
    return;
  }

  data.forEach(vehicle => {
    const row = table.insertRow();

    const idCell = row.insertCell(0);
    const cIdCell = row.insertCell(1);
    const makeCell = row.insertCell(2);
    const modelCell = row.insertCell(3);
    const yearCell = row.insertCell(4);
    const vinCell = row.insertCell(5);
    const licenseCell = row.insertCell(6);

    idCell.textContent = vehicle.vehicle_id;
    cIdCell.textContent = vehicle.customer_id;
    makeCell.textContent = vehicle.make;
    modelCell.textContent = vehicle.model;
    yearCell.textContent = vehicle.year;
    vinCell.textContent = vehicle.vin;
    licenseCell.textContent = vehicle.license_plate;
  });
}

fetch_data().then(data => {
  display_data(data);
});

