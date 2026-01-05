<script>
// ===============================
// SMOOTH SCROLL (HANYA UNTUK #)
// ===============================

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    link.addEventListener('click', e => {

        const href = link.getAttribute('href');

        // kalau bukan anchor (#) → biarkan pindah halaman
        if(!href.startsWith("#")) return;

        // kalau anchor → scroll halus
        e.preventDefault();

        const target = document.querySelector(href);

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});


// ===============================
// FADE IN SECTION
// ===============================
const sections = document.querySelectorAll("section");

if(sections.length > 0){

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add("show");
            }
        });
    },{
        threshold:0.2
    });

    sections.forEach(sec => observer.observe(sec));
}


// ===============================
// FORM VALIDATION (HANYA JIKA ADA FORM)
// ===============================
const btn = document.querySelector("form button");
const inputs = document.querySelectorAll("form input, form textarea");

if(btn){
btn.addEventListener("click", ()=>{

    let kosong = false;

    inputs.forEach(i=>{
        if(i.value.trim()===""){
            i.style.borderColor="red";
            kosong = true;
        } else {
            i.style.borderColor="#ddd";
        }
    });

    if(kosong){
        alert("Harap lengkapi semua data!");
    } else {
        alert("Pesan berhasil dikirim 🙂");
    }

});
}


// ===============================
// SEMUA SECTION DITAMPILKAN
// ===============================
document.querySelectorAll("section").forEach(sec=>{
    sec.classList.add("show");
});
</script>
