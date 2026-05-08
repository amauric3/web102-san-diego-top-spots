$.getJSON("data.json", function(data) {
  data.forEach(function(spot, index) {
    let name = spot.name;
    let description = spot.description;
    let location = spot.location;

    
    let mapLink = "https://www.google.com/maps?q=" + location[0] + "," + location[1];

    // 1. Dropdown option
    $("#place-select").append(`<option value="${index}">${name}</option>`);

    // 2. Table row
    let row = `
      <tr data-index="${index}">
        <td>${name}</td>
        <td>${description}</td>
        <td><a href="${mapLink}" target="_blank">Open in Maps</a></td>
      </tr>
    `;
    $("#top-spots-table tbody").append(row);
  });

  
  function showSpot(index) {
    if (index === "" || index === undefined) return;
    let spot = data[index];
    let mapLink = "https://www.google.com/maps?q=" + spot.location[0] + "," + spot.location[1];

    $("#description-content").html(`<p>${spot.description}</p>`);
    $("#map-content").html(`<a href="${mapLink}" target="_blank" class="map-link">Open in Maps</a>`);

    // Sync highlight
    $("#top-spots-table tbody tr").removeClass("active");
    $(`#top-spots-table tbody tr[data-index="${index}"]`).addClass("active");
  }

  // Dropdown change
  $("#place-select").on("change", function() {
    showSpot($(this).val());
  });

  // Table row click
  $("#top-spots-table tbody").on("click", "tr", function() {
    let idx = $(this).data("index");
    $("#place-select").val(idx);
    showSpot(idx);
  });
});