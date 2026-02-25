$(document).ready(function () {
    let rooms = JSON.parse(localStorage.getItem('rooms')) || [];

    // Function to render rooms
    function renderRooms() {
        $('#roomList').empty();
        rooms.forEach((room, index) => {
            $('#roomList').append(`
                <tr>
                    <td>${room.number}</td>
                    <td>${room.type}</td>
                    <td>${room.price}</td>
                    <td class="status-${room.status.toLowerCase()}">${room.status}</td>
                    <td>
                        <button class="btn btn-sm btn-warning editBtn" data-index="${index}">Edit</button>
                        <button class="btn btn-sm btn-danger deleteBtn" data-index="${index}">Delete</button>
                    </td>
                </tr>
            `);
        });
    }

    renderRooms();

    // Add / Update Room
    $('#roomForm').submit(function (e) {
        e.preventDefault();
        const roomData = {
            number: $('#roomNumber').val(),
            type: $('#roomType').val(),
            price: $('#roomPrice').val(),
            status: $('#roomStatus').val()
        };
        const index = $('#roomIndex').val();
        if (index === '') {
            // Create
            rooms.push(roomData);
        } else {
            // Update
            rooms[index] = roomData;
            $('#saveBtn').text('Add Room');
        }
        localStorage.setItem('rooms', JSON.stringify(rooms));
        renderRooms();
        this.reset();
        $('#roomIndex').val('');
    });

    // Edit Room
    $(document).on('click', '.editBtn', function () {
        const index = $(this).data('index');
        const room = rooms[index];
        $('#roomNumber').val(room.number);
        $('#roomType').val(room.type);
        $('#roomPrice').val(room.price);
        $('#roomStatus').val(room.status);
        $('#roomIndex').val(index);
        $('#saveBtn').text('Update Room');
    });

    // Delete Room
    $(document).on('click', '.deleteBtn', function () {
        const index = $(this).data('index');
        if (confirm('Are you sure you want to delete this room?')) {
            rooms.splice(index, 1);
            localStorage.setItem('rooms', JSON.stringify(rooms));
            renderRooms();
        }
    });
});