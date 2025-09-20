import Image from 'next/image'

const HomePage = () => {
  return (
    <div className="relative h-[80vh] rounded-lg overflow-hidden shadow-md">
      <img src="contact.jpg" alt="contact" className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <div className="text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to MySite</h1>
          <p className="text-lg">Clean. Simple. Powered by Next.js 15 and Tailwind CSS.</p>
        </div>
      </div>
    </div>
  )
}

export default HomePage
