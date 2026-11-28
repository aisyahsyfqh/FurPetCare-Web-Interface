<!-- Letak sebelum </body> -->
<script>
    // Ambil form element
    const lostForm = document.querySelector('.lost-form form');

    // Tambah event listener untuk submit
    lostForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Elak page reload

        // Ambil value setiap field
        const fullName = lostForm.querySelector('input[type="text"]').value.trim();
        const email = lostForm.querySelector('input[type="email"]').value.trim();
        const area = lostForm.querySelector('select').value;
        const description = lostForm.querySelector('textarea').value.trim();
        const petImage = lostForm.querySelector('input[type="file"]').files[0];

        // Validate fields (extra check)
        if (!fullName || !email || !area || !description || !petImage) {
            alert("Please fill in all required fields!");
            return;
        }

        // Optional: Check email format (basic)
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address!");
            return;
        }

        // Jika semua ok, show success message
        alert("Thank you, " + fullName + "! Your lost pet report has been submitted successfully.");

        // Reset form
        lostForm.reset();
    });
</script>
