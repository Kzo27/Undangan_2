const MEDIA = '/media/templates/catalog/gunungan-grace'
const SPRITE = '/nika-template/image/gunungan-grace/gunungan-grace-sprite.svg'

// ============================================================
//  DATA UNDANGAN — ubah semua data di file ini
//  Cara mengganti foto: taruh file di public/media/... lalu
//  ubah path-nya di bawah, atau taruh file baru lalu copy ke
//  public/media/templates/catalog/gunungan-grace/
// ============================================================

export const SPRITE_URL = SPRITE

export const invitation = {
  meta: {
    title: 'Undangan Pernikahan Muhammad Firmansyah & Fadia Octaviani S.Pd',
    description: 'Kami mengundang Anda menghadiri acara pernikahan kami.',
  },

  theme: {
    primary: '#4a2e1c', // warna utama (coklat gelap)
    secondary: '#b08a4e', // warna aksen (emas)
    fontPrimary: 'Cormorant Garamond',
  },

  guest: {
    defaultName: 'Tamu Undangan', // nama default, ganti otomatis via URL ?to=Nama+Tamu
  },

  couple: {
    groom: {
      nickname: 'Firman',
      fullName: 'Muhammad Firmansyah',
      parents: 'Putra dari Bapak Lukman & Ibu Mufakhomah',
      photo: '/foto/firman.jpeg',
    },
    bride: {
      nickname: 'Fadia',
      fullName: 'Fadia Octaviani S.Pd',
      parents: 'Putri dari Bapak Moh. Samudi & Ibu Rohmah',
      photo: '/foto/fadia.jpeg',
    },
    lead: 'Dengan penuh rasa syukur dan sukacita, kami bermaksud menyelenggarakan pernikahan putra-putri kami.',
  },

  wedding: {
    heroKicker: 'The Wedding of',
    heroPhoto: `${MEDIA}/8cfcec70-8032-490f-9b61-72387c6151f3.jpg`,
    // Untuk countdown — format ISO (tanggal resepsi/akad)
    date: '2026-12-08T08:00:00+07:00',
    display: 'Selasa, 8 Desember 2026',
    weekday: 'Selasa',
    day: '8',
    monthYear: 'Desember 2026',
    city: 'Kotanagaya',
    saveNote: 'Unduh Mantu pukul 08:00',
  },

  quote: {
    title: 'Ayat',
    text: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
    source: 'QS. Ar-Rum : 21',
  },

  story: {
    title: 'Kisah Kami',
    items: [
      {
        year: '2020',
        title: 'Our love story',
        text: 'Pertemuan yang sederhana tumbuh menjadi jalan yang kami tempuh bersama.',
      },
      {
        year: '2026',
        title: 'He asked & she said yes',
        text: 'Sebuah tanya dijawab dengan ya, dan hari baru kami mulai dari situ.',
      },
    ],
  },

  events: {
    title: 'Acara',
    lead: 'Rangkaian acara pernikahan kami',
    items: [
      {
        roman: 'I',
        icon: `${SPRITE}#gg-art-pendopo`,
        name: 'Unduh Mantu',
        time: '08:00 · Selesai',
        date: 'Selasa, 8 Desember 2026',
        place: 'Rumah Mempelai Pria',
        address: 'Kotanagaya',
      },
    ],
  },

  gallery: {
    title: 'Galeri',
    label: 'Foto galeri',
    photos: [
      `${MEDIA}/58b4173e-6868-4986-a02c-4b118cffe3b1.jpg`,
      `${MEDIA}/7407e6b7-7056-477f-946f-bb546f5b1bb8.jpg`,
      `${MEDIA}/1c42485a-79d9-4a33-96da-5238a4e47ce3.jpg`,
      `${MEDIA}/22bef8b3-c332-41c3-bbef-adc5dc4eb260.jpg`,
      `${MEDIA}/4c971bba-9c7e-475b-82fa-10e91aa8d01c.jpg`,
      `${MEDIA}/15d537fb-0cdd-420f-9913-4797045de1f5.jpg`,
      `${MEDIA}/1b6e2a7e-f746-4ec7-9d57-e4a2248cf241.jpg`,
    ],
  },

  gift: {
    title: 'Tanda Kasih',
    lead: 'Doa restu Anda adalah karunia terindah. Bila berkenan memberi tanda kasih, dapat melalui:',
    label: 'Rekening',
    accounts: [
      { bank: 'BRI', accountNumber: '519601018382535', accountHolder: 'Fadia Oktaviani' },
      { bank: 'SeaBank', accountNumber: '901076936632', accountHolder: 'Muhamad Firmansyah' },
    ],
    copyText: 'Salin nomor',
    copySuccess: 'Nomor rekening berhasil disalin.',
  },

  rsvp: {
    title: 'Ucapan & Kehadiran',
    asideText: 'Rawuh panjenengan dados kabagyan kami',
    fields: {
      name: 'Nama lengkap',
      namePlaceholder: 'Nama',
      attendance: 'Kehadiran',
      attending: 'Hadir',
      notAttending: 'Tidak hadir',
      countLabel: 'Jumlah tamu',
      message: 'Pesan / ucapan',
      messagePlaceholder: 'Pesan untuk Mempelai',
    },
    submit: 'Kirim',
    successTitle: 'Matur nuwun!',
    successText: 'Konfirmasi Anda sudah kami terima.',
  },

  footer: {
    message: 'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.',
    creditAdorn: 'Undangan digital oleh', // kosongkan untuk tidak menampilkan
    creditLink: 'https://wa.me/6285343927739',
    creditLinkText: 'KenzzCode',
  },

  music: {
    src: '/media/backsounds/templates/canon-in-d-major-cdf680e6-1793292561.mp3',
    playTitle: 'Putar musik',
    pauseTitle: 'Jeda musik',
  },
}