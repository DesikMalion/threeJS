# Role: Senior WebXR Developer
# Task: Force-Start MR Mode & Direct Rendering

Saya ingin menyederhanakan alur untuk debugging. Tolong ubah kode dengan ketentuan berikut:

1. **Auto-Enter AR:** Hilangkan semua tombol "Enter AR", "Start AR", atau "StartOverlay". Saat halaman `https://IP:PORT` dibuka di Oculus, aplikasi harus langsung mencoba masuk ke mode AR Passthrough secara otomatis (Gunakan `sessionInit` langsung pada Provider).
2. **Simplified Page.tsx:** Bersihkan `src/app/page.tsx`. Jadikan layar full-screen Canvas tanpa elemen HTML 2D yang menutupi (z-index).
3. **Direct Model Loading:** - Di dalam `Scene.tsx`, pastikan `<Piston />` dirender langsung.
   - Tambahkan `<ambientLight intensity={2} />` dan `<pointLight position={[5, 5, 5]} />` agar objek tidak hitam.
4. **Fallback Mesh:** Jika `Piston.glb` gagal dimuat, tampilkan `<mesh><boxGeometry args={[0.2, 0.2, 0.2]} /><meshStandardMaterial color="green" /></mesh>` tepat di posisi `[0, 1.2, -0.5]` (depan mata user).
5. **Debug Log:** Tambahkan `console.log` di dalam `Piston.tsx` untuk memastikan apakah file `.glb` berhasil di-load atau error 404.

Tujuannya: Begitu saya buka URL di Oculus, saya ingin langsung melihat objek (piston atau kotak hijau) melayang di depan saya tanpa klik tombol apa pun.