import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, 
  Play, 
  Leaf, 
  Trash2, 
  Recycle,
  Droplets,
  Zap,
  ArrowRight,
  X
} from 'lucide-react';

const ARTICLES = [
  {
    id: 1,
    title: 'Cara Memilah Sampah di Rumah',
    category: 'Dasar',
    time: '5 min baca',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=400',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    content: [
      {
        title: '1. Sampah Organik (Kompos)',
        description: 'Termasuk sisa makanan, sayuran, buah-buahan, dan daun-daunan. Sampah ini dapat terurai secara alami dan bisa dijadikan kompos untuk pupuk tanaman.',
        tips: ['Pisahkan dari sampah lainnya', 'Letakkan di wadah terpisah', 'Gunakan untuk composting di rumah']
      },
      {
        title: '2. Sampah Plastik',
        description: 'Kantong plastik, botol plastik, wadah makanan plastik, dan kemasan plastik lainnya. Plastik dapat didaur ulang menjadi produk baru.',
        tips: ['Cuci sebelum menyimpan', 'Pisahkan berdasarkan tipe plastik (HDPE, PET, dll)', 'Keringkan dengan baik']
      },
      {
        title: '3. Sampah Kertas & Karton',
        description: 'Kertas bekas, kardus, kotak makanan, dan buku lama. Sampah ini dapat didaur ulang menjadi kertas baru atau pulp.',
        tips: ['Kumpulkan terpisah', 'Hindari kertas yang basah atau berminyak', 'Kompakkan untuk hemat tempat']
      },
      {
        title: '4. Sampah Logam',
        description: 'Kaleng minuman, tutup botol, paku, dan barang logam lainnya. Logam dapat diproses ulang berulang kali tanpa mengurangi kualitas.',
        tips: ['Cuci kaleng bekas minuman', 'Hati-hati dengan tepi yang tajam', 'Kumpulkan di wadah khusus']
      },
      {
        title: '5. Sampah Elektronik',
        description: 'Baterai bekas, charger lama, dan perangkat elektronik. Jenis sampah ini memerlukan penanganan khusus karena mengandung bahan berbahaya.',
        tips: ['Jangan campurkan dengan sampah lain', 'Bawa ke pusat daur ulang khusus', 'Simpan di tempat yang aman']
      },
      {
        title: '6. Sampah Kaca',
        description: 'Botol kaca, gelas pecah, dan kemasan kaca lainnya. Kaca dapat didaur ulang sepenuhnya tanpa penurunan kualitas.',
        tips: ['Hati-hati agar tidak membahayakan', 'Pisahkan dari sampah lainnya', 'Bungkus dengan aman sebelum dibuang']
      }
    ]
  },
  {
    id: 2,
    title: 'Emas vs Inflasi',
    category: 'Finansial',
    time: '8 min baca',
    image: 'https://images.unsplash.com/photo-1589758438368-2151a2a8c55b?auto=format&fit=crop&q=80&w=400',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    content: [
      {
        title: 'Mengapa Emas Penting?',
        description: 'Emas telah menjadi alat penyimpan nilai selama berabad-abad. Tidak seperti uang kertas yang dapat terdepresiasi, emas mempertahankan nilai intrinsiknya dan bahkan cenderung meningkat seiring waktu.',
        tips: ['Investasi jangka panjang yang aman', 'Melindungi dari inflasi dan krisis ekonomi', 'Likuiditas tinggi dan mudah dijual']
      },
      {
        title: 'Inflasi: Musuh Diam-diam Tabungan Anda',
        description: 'Inflasi adalah peningkatan harga barang dan jasa secara umum. Ketika inflasi tinggi, nilai uang Anda berkurang, berarti uang yang Anda simpan hari ini akan memiliki daya beli lebih rendah di masa depan.',
        tips: ['Uang di bank tanpa investasi terus menyusut nilainya', 'Suku bunga bank sering lebih rendah dari inflasi', 'Daya beli berkurang setiap tahunnya']
      },
      {
        title: 'Emas Sebagai Lindung Nilai (Hedge)',
        description: 'Emas bertindak sebagai pertahanan terhadap inflasi dan ketidakstabilan mata uang. Ketika inflasi meningkat, harga emas biasanya juga naik, sehingga nilai investasi Anda tetap terlindungi.',
        tips: ['Harga emas berkorelasi negatif dengan nilai uang', 'Efektif melindungi kekayaan dalam jangka panjang', 'Diversifikasi portfolio yang sempurna']
      },
      {
        title: 'Perbandingan: Uang Kertas vs Emas',
        description: 'Uang kertas adalah aset yang nilainya ditentukan oleh pemerintah dan dapat berfluktuasi. Emas memiliki nilai intrinsik yang tidak bergantung pada keputusan pemerintah manapun.',
        tips: ['Uang kertas: nilai bergantung pemerintah, mudah terdepresiasi', 'Emas: nilai universal, diakui di seluruh dunia', 'Emas tidak akan pernah bernilai nol']
      },
      {
        title: 'Sejarah Terbukti: Emas Selalu Bernilai',
        description: 'Sepanjang sejarah, emas telah mempertahankan nilainya terhadap berbagai mata uang. Saat mata uang lain mengalami devaluasi besar-besaran, emas tetap stabil dan bahkan mengalami apresiasi.',
        tips: ['Emas telah digunakan sebagai alat tukar selama 5000 tahun', 'Tidak ada mata uang yang bertahan selamanya, hanya emas', 'Investasi emas memberikan ketenangan pikiran']
      },
      {
        title: 'Mulai Investasi Emas Melalui EcoGold',
        description: 'Dengan mengubah sampah Anda menjadi emas melalui EcoGold, Anda tidak hanya berkontribusi pada lingkungan tetapi juga membangun investasi yang aman untuk masa depan. Setiap kilogram sampah yang Anda setor adalah investasi berharga.',
        tips: ['Setor sampah dan dapatkan emas tanpa modal besar', 'Investasi ramah lingkungan dan menguntungkan', 'Mulai dari sekarang dan lihat kekayaan Anda tumbuh bersama alam']
      }
    ]
  },
  {
    id: 3,
    title: 'Teknik Memilah Sampah untuk Pemula',
    category: 'Memilah Sampah',
    time: '6 min baca',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&q=80&w=400',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    content: [
      {
        title: 'Kenali 3 Arus Utama',
        description: 'Mulailah dengan membagi sampah menjadi organik, anorganik yang dapat didaur ulang, dan anorganik tidak dapat didaur ulang. Ini memudahkan pengolahan selanjutnya.',
        tips: ['Sediakan 3 wadah berbeda', 'Berlabel wadah agar seluruh keluarga paham', 'Jangan mencampur sampah basah dan kering']
      },
      {
        title: 'Klasifikasi Plastik Sederhana',
        description: 'Plastik memiliki banyak jenis; yang paling umum adalah PET (botol minum) dan HDPE (ember, wadah). Pisahkan botol dari plastik film.',
        tips: ['Kempiskan botol untuk menghemat tempat', 'Buang tutup terpisah jika diminta pihak daur ulang', 'Bilas dan keringkan sebelum kumpulkan']
      },
      {
        title: 'Sampah Organik: Manfaatkan Kompos',
        description: 'Sisa sayur, pelepah, dan daun dapat diolah menjadi kompos yang berguna untuk tanaman rumah.',
        tips: ['Potong kecil sisa makanan', 'Campur dengan bahan kering seperti daun', 'Jaga kelembapan agar mikroba bekerja optimal']
      }
    ]
  },
  {
    id: 4,
    title: 'Panduan Komposting Sederhana di Rumah',
    category: 'Komposting',
    time: '7 min baca',
    image: 'https://images.unsplash.com/photo-1524594154902-9f6b5d9b7b6d?auto=format&fit=crop&q=80&w=400',
    color: 'text-emerald-700',
    bg: 'bg-emerald-50',
    content: [
      {
        title: 'Pilih Metode Kompos yang Tepat',
        description: 'Metode dapat berupa kompos terbuka, komposter tertutup, atau vermikomposting (cacing). Pilih sesuai ruang dan kebutuhan Anda.',
        tips: ['Vermikomposting cocok untuk apartemen kecil', 'Komposter tertutup mengurangi bau', 'Kompos terbuka butuh lahan lebih besar']
      },
      {
        title: 'Rasio Hijau dan Cokelat',
        description: 'Campurkan bahan hijau (sisa makanan) dan cokelat (daun kering/kertas) dengan perbandingan sekitar 2:1 untuk hasil kompos optimal.',
        tips: ['Aduk berkala untuk sirkulasi udara', 'Jaga kelembapan seperti spons peras', 'Hindari daging dan produk susu']
      },
      {
        title: 'Waktu dan Pemakaian Kompos',
        description: 'Kompos matang biasanya memerlukan 2–6 bulan tergantung metode. Kompos siap dikenali dari aroma tanah dan tekstur halus.',
        tips: ['Saring kompos sebelum pakai pada tanaman', 'Gunakan sebagai pupuk organik untuk pot dan kebun', 'Simpan kompos matang di tempat kering']
      }
    ]
  },
  {
    id: 5,
    title: 'Mengelola Sampah Plastik Secara Efektif',
    category: 'Plastik',
    time: '6 min baca',
    image: 'https://images.unsplash.com/photo-1581579182911-5dc7d5b1b0f2?auto=format&fit=crop&q=80&w=400',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    content: [
      {
        title: 'Kurangi, Gunakan Ulang, Daur Ulang',
        description: 'Prinsip 3R adalah langkah utama: kurangi penggunaan plastik sekali pakai, gunakan ulang bila memungkinkan, lalu daur ulang yang tersisa.',
        tips: ['Bawa tas belanja sendiri', 'Pilih produk tanpa kemasan berlebihan', 'Gunakan kembali wadah plastik']
      },
      {
        title: 'Membersihkan Plastik Sebelum Didaur Ulang',
        description: 'Plastik yang kotor atau berminyak sulit diproses. Cuci dan keringkan sebelum disetorkan ke tempat daur ulang.',
        tips: ['Gunakan sabun ringan untuk membersihkan', 'Keringkan agar tidak menimbulkan jamur', 'Pisahkan label jika memungkinkan']
      }
    ]
  },
  {
    id: 6,
    title: 'Penanganan Limbah Elektronik (e-waste)',
    category: 'Limbah B3',
    time: '5 min baca',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b80d1e4?auto=format&fit=crop&q=80&w=400',
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    content: [
      {
        title: 'Mengapa e-waste Berbahaya?',
        description: 'Perangkat elektronik mengandung bahan berbahaya seperti timbal, merkuri, dan bahan kimia lain yang merusak lingkungan jika dibuang sembarangan.',
        tips: ['Jangan membongkar sendiri jika tidak aman', 'Kumpulkan baterai terpisah', 'Bawa ke pusat pengolahan resmi']
      },
      {
        title: 'Rute Pengolahan yang Benar',
        description: 'Cari program take-back atau pusat pengumpulan lokal yang bekerja sama dengan produsen atau organisasi daur ulang resmi.',
        tips: ['Periksa kebijakan daur ulang kota Anda', 'Manfaatkan event pengumpulan e-waste', 'Mintalah sertifikat pemrosesan jika tersedia']
      }
    ]
  }
];

const VIDEOS = [
  {
    title: 'Edukasi Daur Ulang & Manfaat Lingkungan',
    duration: '12:45',
    category: 'Video Edukasi',
    views: '2.5k views',
    videoId: 'nrANKUUHBf0'
  }
];

export default function Education() {
  const [selectedArticle, setSelectedArticle] = useState<typeof ARTICLES[0] | null>(null);

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-12">
      <header className="space-y-4 max-w-2xl">
        <h2 className="text-4xl font-black text-slate-900 tracking-tighter">Edukasi Hijau</h2>
        <p className="text-slate-500 text-lg leading-relaxed">
          Belajar lebih banyak tentang lingkungan dan cara memaksimalkan keuntungan dari pengelolaan sampah Anda.
        </p>
      </header>

      {/* Featured Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ARTICLES.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => setSelectedArticle(item)}
            className="group glass-card rounded-[2.5rem] overflow-hidden border border-slate-100 flex flex-col sm:flex-row h-full hover:shadow-2xl hover:shadow-slate-200 transition-all cursor-pointer"
          >
            <div className="w-full sm:w-2/5 h-48 sm:h-auto overflow-hidden">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
              <div>
                <span className={`px-4 py-1.5 rounded-full ${item.bg} ${item.color} text-[10px] font-black uppercase tracking-widest`}>
                  {item.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-4 group-hover:text-emerald-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-400 mt-2 font-medium">{item.time}</p>
              </div>
              <button className="flex items-center gap-2 text-sm font-bold text-slate-900 group/btn">
                Baca Selengkapnya
                <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
              </button>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Topics */}
      <section className="space-y-8">
        <h3 className="text-2xl font-black text-slate-900">Topik Terpopuler</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Daur Ulang', icon: Recycle, color: 'emerald' },
            { label: 'Hemat Air', icon: Droplets, color: 'blue' },
            { label: 'Energi Bersih', icon: Zap, color: 'amber' },
            { label: 'Limbah B3', icon: Trash2, color: 'rose' },
          ].map((topic, i) => (
            <button key={topic.label} className="p-6 glass-card rounded-3xl border border-slate-100 flex flex-col items-center gap-4 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all group">
              <div className={`p-4 rounded-2xl bg-${topic.color}-50 text-${topic.color}-500 group-hover:scale-110 transition-transform`}>
                <topic.icon size={32} />
              </div>
              <span className="font-bold text-sm text-slate-800">{topic.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Videos Section */}
      <section className="bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white space-y-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px]" />
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-400">
              <Play size={20} fill="currentColor" />
              <span className="text-xs font-bold uppercase tracking-widest">Video Tutorial</span>
            </div>
            <h3 className="text-3xl font-black">Belajar Lewat Video</h3>
          </div>
          <button className="text-sm font-bold text-emerald-400 border-b border-emerald-400/30 pb-1">Lihat Semua Video</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {VIDEOS.map((video, i) => (
            <a key={i} href={`https://youtu.be/${video.videoId}`} target="_blank" rel="noopener noreferrer" className="group relative aspect-video rounded-[2rem] overflow-hidden bg-slate-800 border border-white/5 cursor-pointer hover:border-white/10 transition-all">
              <img 
                src={`https://img.youtube.com/vi/${video.videoId}/maxresdefault.jpg`}
                alt={video.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-125 transition-transform duration-500">
                  <Play size={24} fill="white" className="ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <span className="px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold backdrop-blur-md border border-white/10 uppercase">
                  {video.category} • {video.duration}
                </span>
                <h4 className="mt-2 text-lg font-bold">{video.title}</h4>
                <p className="text-[10px] text-white/40 mt-1">{video.views}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Article Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white rounded-3xl max-w-2xl w-full my-8 shadow-2xl"
          >
            {/* Header */}
            <div className="relative h-64 overflow-hidden rounded-t-3xl">
              <img 
                src={selectedArticle.image} 
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-900 rounded-full p-2 transition-all"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 md:p-12 space-y-8">
              <div>
                <span className={`px-4 py-1.5 rounded-full ${selectedArticle.bg} ${selectedArticle.color} text-[10px] font-black uppercase tracking-widest`}>
                  {selectedArticle.category}
                </span>
                <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4">{selectedArticle.title}</h2>
                <p className="text-slate-500 mt-2">{selectedArticle.time}</p>
              </div>

              <div className="space-y-6">
                {selectedArticle.content?.map((section, idx) => (
                  <div key={idx} className="border-l-4 border-emerald-500 pl-6 space-y-3">
                    <h3 className="text-xl font-bold text-slate-900">{section.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{section.description}</p>
                    {section.tips && section.tips.length > 0 && (
                      <ul className="space-y-2 mt-3">
                        {section.tips.map((tip, tipIdx) => (
                          <li key={tipIdx} className="flex items-start gap-3">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0" />
                            <span className="text-sm text-slate-600">{tip}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={() => setSelectedArticle(null)}
                className="w-full py-3 bg-emerald-500 text-white font-bold rounded-xl hover:bg-emerald-600 transition-colors"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
