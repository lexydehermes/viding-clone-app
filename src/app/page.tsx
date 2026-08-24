export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-purple-50 to-pink-50 py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-pink-500/10 text-pink-600 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
                #1 Platform Undangan Digital
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Solusi Digital{' '}
                <span className="text-pink-500">Pernikahan Impian</span>
              </h1>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Jadikan pernikahan impianmu lebih modern dengan Viding, solusi digital pernikahan terlengkap!
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/register" className="bg-pink-500 text-white text-center px-8 py-3 rounded-full font-semibold hover:bg-pink-600 transition-colors">
                  Pesan Sekarang
                </a>
                <a href="/login" className="border-2 border-pink-500 text-pink-500 text-center px-8 py-3 rounded-full font-semibold hover:bg-pink-500 hover:text-white transition-colors">
                  Coba Gratis
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-full aspect-square max-w-md mx-auto bg-gradient-to-br from-pink-200 to-purple-200 rounded-3xl flex items-center justify-center">
                <span className="text-6xl">💒</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-8 -mt-28 relative z-10">
            {[
              { title: 'Undangan Digital', icon: '💌', href: '/id/undangan-digital' },
              { title: 'Buku Tamu Digital', icon: '📖', href: '/id/buku-tamu-digital' },
              { title: 'Live Streaming', icon: '🎥', href: '/id/live-streaming' },
            ].map((product) => (
              <a
                key={product.title}
                href={product.href}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden border border-gray-100 p-8 text-center"
              >
                <div className="text-5xl mb-4">{product.icon}</div>
                <h3 className="font-semibold text-gray-900 group-hover:text-pink-500 transition-colors text-xl">
                  {product.title}
                </h3>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-4xl md:text-5xl font-bold text-pink-500 mb-2">500+</div>
              <p className="text-gray-600">Pernikahan bahagia</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-4xl md:text-5xl font-bold text-pink-500 mb-2">100K+</div>
              <p className="text-gray-600">Tamu undangan</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-4xl md:text-5xl font-bold text-pink-500 mb-2">0+ CO₂e</div>
              <p className="text-gray-600">Jejak karbon dikurangi</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
