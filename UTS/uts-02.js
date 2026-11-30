const mahasiswa = {nama : 'Siti Aminah', alamat: null};

console.log(`Kota : ${mahasiswa.alamat ? mahasiswa.alamat.kota : 'Kota Tidak Tercatat'}`);
console.log(`Alamat: ${mahasiswa.alamat ?? 'Alamat Tidak Tercatat'}`);