const container = document.getElementById('seatsContainer');
const count = document.getElementById('count');
const total = document.getElementById('total');
const movieSelect = document.getElementById('movie');
const confirmBtn = document.getElementById('confirm');

let ticketPrice = +movieSelect.value;


for (let i = 0; i < 5 * 8; i++) {
  const seat = document.createElement('div');
  seat.classList.add('seat');
  container.appendChild(seat);
}


const bookedSeats = [3, 5, 9, 17, 24];
bookedSeats.forEach(i => container.children[i].classList.add('booked'));


populateUI();

function updateSelectedCount() {
  const selectedSeats = container.querySelectorAll('.seat.selected'); 
  const selectedCount = selectedSeats.length;
  const totalAmount = selectedCount * ticketPrice;

  count.innerText = selectedCount;
  total.innerText = totalAmount;

  const seatIndexes = [...selectedSeats].map(seat => [...container.children].indexOf(seat));

  
  const bookingData = {
    movieIndex: movieSelect.selectedIndex,
    movieName: movieSelect.options[movieSelect.selectedIndex].text,
    seats: seatIndexes,
    totalAmount: totalAmount
  };


  localStorage.setItem('bookingData', JSON.stringify(bookingData));
   console.log("Stored Booking Data:", bookingData);
}

function populateUI() {
  const selectedSeats = JSON.parse(localStorage.getItem('selectedSeats'));
  const selectedMovieIndex = localStorage.getItem('selectedMovieIndex');


  if (selectedMovieIndex !== null) {
    movieSelect.selectedIndex = selectedMovieIndex;
    ticketPrice = +movieSelect.value;
  }


  if (selectedSeats !== null && selectedSeats.length > 0) {
    [...container.children].forEach((seat, index) => {
      if (selectedSeats.includes(index) && !seat.classList.contains('booked')) {
        seat.classList.add('selected');
      }
    });
  }

  const selectedCount = container.querySelectorAll('.seat.selected').length;
  count.innerText = selectedCount;
  total.innerText = selectedCount * ticketPrice;
}


container.addEventListener('click', e => {
  if (e.target.classList.contains('seat') && !e.target.classList.contains('booked')) {
    e.target.classList.toggle('selected');
    updateSelectedCount();
  }
});

movieSelect.addEventListener('change', e => {
  ticketPrice = +e.target.value;
  updateSelectedCount();
});

confirmBtn.addEventListener('click', () => {
  const selectedSeats = container.querySelectorAll('.seat.selected');

  if (selectedSeats.length === 0) {
    alert('Please select at least one seat!');
    return;
  }

  selectedSeats.forEach(seat => {
    seat.classList.remove('selected');
    seat.classList.add('booked');
  });

  alert(`Booking Confirmed!\nSeats: ${selectedSeats.length}\nTotal: ₹${selectedSeats.length * ticketPrice}`);

  localStorage.removeItem('selectedSeats');
  updateSelectedCount();
});
