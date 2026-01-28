document.getElementById("borang").addEventListener("submit", function(e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefon = document.getElementById("telefon").value.trim();
    const kategori = document.getElementById("kategori").value;

    if (!nama || !email || !telefon || !kategori) {
        alert("Sila lengkapkan semua medan wajib!");
        return;
    }

    document.getElementById("output").innerHTML = `
        <h3>Butiran Tempahan</h3>
        <table width="100%" cellpadding="10" style="border-collapse:collapse; margin-top:10px; border:1px solid #ccc;">
            <tr style="background-color:#1e40af; color:#fff;">
                <th>Maklumat</th>
                <th>Butiran</th>
            </tr>
            <tr><td>Nama</td><td>${nama}</td></tr>
            <tr><td>Email</td><td>${email}</td></tr>
            <tr><td>No Telefon</td><td>${telefon}</td></tr>
            <tr><td>Kategori</td><td>${kategori}</td></tr>
        </table>
        <p style="margin-top:15px; font-size:1.1em; color:green;">
            Terima kasih ${nama}, tempahan anda telah berjaya direkodkan!
        </p>
    `;

    document.getElementById("borang").reset();
});
