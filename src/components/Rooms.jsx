import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Maximize2 } from 'lucide-react'
import ImageWithFallback from './common/ImageWithFallback'
import Reveal from './common/Reveal'
import MediaPreviewModal from './common/MediaPreviewModal'
import room1 from '../assets/image/rooms/room-1.jpg'
import room2 from '../assets/image/rooms/room-2.jpg'
import room3 from '../assets/image/rooms/room-3.jpg'
import room4 from '../assets/image/rooms/room-4.jpg'
import room5 from '../assets/image/rooms/room-5.jpg'
import room6 from '../assets/image/rooms/room-6.jpg'
import room7 from '../assets/image/rooms/room-7.jpg'

const rooms = [
  {
    id: 'drongo',
    name: 'Drongo',
    desc: 'Comfortable, practical, and perfect for a quick city stay.',
    price: '₹4,500',
    image: room5,
  },
  {
    id: 'macaw',
    name: 'Macaw',
    desc: 'More space to stretch out after a long day of meetings.',
    price: '₹6,000',
    image: room4,
  },
  {
    id: 'kingfisher',
    name: 'Kingfisher',
    desc: 'Extra room when your stay calls for a little more.',
    price: '₹8,500',
    image: room3,
  },
  {
    id: 'sparrow',
    name: 'Sparrow',
    desc: 'Compact yet fully equipped for the solo traveler.',
    price: '₹3,500',
    image: room1,
  },
  {
    id: 'roller',
    name: 'Roller',
    desc: 'Plenty of space for everyone to relax and unwind together.',
    price: '₹10,500',
    image: room2,
  },
  {
    id: 'pitta',
    name: 'Pitta',
    desc: 'Plenty of space for everyone to relax and unwind together.',
    price: '₹10,500',
    image: room7,
  },
  {
    id: 'hummingbird',
    name: 'Humming Bird',
    desc: 'Plenty of space for everyone to relax and unwind together.',
    price: '₹10,500',
    image: room6,
  },
]

function RoomCard({ room, index, onPreview }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="bg-white overflow-hidden group p-3 sm:p-4 flex flex-col justify-between w-[72vw] max-w-[280px] sm:max-w-none sm:w-[340px] lg:w-[380px] shrink-0 snap-center sm:snap-start"
      style={{ 
        boxShadow: '0 20px 45px -8px rgba(0, 0, 0, 0.14), 0 8px 18px -4px rgba(0, 0, 0, 0.06)', 
        borderRadius: '20px' 
      }}
    >
      {/* Room image — click to preview */}
      <div 
        onClick={() => onPreview && onPreview(room)}
        className="relative h-[180px] sm:h-[250px] overflow-hidden rounded-[12px] cursor-pointer group/img"
      >
        <ImageWithFallback
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover/img:scale-105 rounded-[12px]"
        />
        {/* Preview hover icon */}
        <div className="absolute top-2.5 right-2.5 z-10 opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/60 backdrop-blur-md p-1.5 rounded-full text-white pointer-events-none">
          <Maximize2 className="w-3.5 h-3.5 text-white" />
        </div>
      </div>

      {/* Card content */}
      <div className="px-1 sm:px-2 pt-4 pb-1">
        <h3 className="font-bold text-[#1a1a1a] text-[15px] sm:text-[17px] mb-1.5" style={{ fontWeight: 700 }}>{room.name}</h3>
        <p className="text-[#666] text-[12px] sm:text-[14px] leading-relaxed mb-4">{room.desc}</p>

        <div className="flex items-center justify-between">
          {/* <div>
            <span className="text-[#555] text-[12px] sm:text-[14px]">From </span>
            <span className="text-[#7B2D16] font-bold text-[14px] sm:text-[16px]">{room.price}</span>
            <span className="text-[#999] text-[11px] sm:text-[13px]"> / night</span>
          </div> */}
          {/* Circle arrow button */}
          <motion.button
            onClick={() => onPreview && onPreview(room)}
            whileHover={{ backgroundColor: '#7B2D16', borderColor: '#7B2D16' }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full border border-[#bbb] flex items-center justify-center transition-all duration-200 group/btn cursor-pointer"
            style={{ color: '#1a1a1a' }}
            title="Preview room image"
            aria-label="Preview room image"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="group-hover/btn:stroke-white transition-colors duration-200">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Rooms() {
  const scrollRef = useRef(null)
  const [previewMedia, setPreviewMedia] = useState(null)

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section id="rooms" style={{ backgroundColor: '#FAF6F1' }} className="pt-12 pb-16 scroll-mt-24">
      {/* ── INTRO SECTION ── */}
      <div className="max-w-[1100px] mx-auto px-6 text-center mb-10">
        <Reveal type="fade" delay={0}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[1px] bg-[#7B2D16]/30"></div>
            <p className="text-[12px] font-bold tracking-[0.22em] text-[#7B2D16] uppercase">
              Rooms
            </p>
            <div className="w-10 h-[1px] bg-[#7B2D16]/30"></div>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <h2 className="font-display text-[26px] lg:text-[34px] font-normal text-[#1a1a1a] mb-3">
            Who is Chidiya Ghar For?
          </h2>
        </Reveal>
        <Reveal delay={0.5}>
          <p className="text-[#666] text-[15px] sm:text-[16px] leading-relaxed mb-4 max-w-[900px] mx-auto">
            Chidiya Ghar is designed to accommodate people from diverse professional backgrounds. Our flexibility of stay caters to both short-term requirements and extended stays.
          </p>
        </Reveal>
        <Reveal delay={0.8}>
          <motion.div 
            whileHover="hover"
            className="flex flex-wrap justify-center gap-1.5 sm:gap-2 w-full mx-auto mb-5 py-4 -my-4"
          >
            {[
              'IT & Technology Professionals',
              'Corporate Employees',
              'Consultants & Project Teams',
              'Startup Professionals',
              'Business Travellers',
              'Trainers & Visiting Faculty',
              'Medical Professionals',
              'Sports Professionals',
              'Students & Aspiring Professionals',
              'Visiting Families'
            ].map((tag) => (
              <span
                key={tag}
                className="relative inline-flex items-center text-[10.5px] sm:text-[11.5px] font-medium bg-white text-[#7B2D16] px-2.5 py-1 rounded-full shadow-sm cursor-default group"
              >
                {/* Base Faint Border */}
                <span className="absolute inset-0 rounded-full border border-[#7B2D16]/20 pointer-events-none"></span>
                
                {/* Animated Dark Border - hidden on mobile to simplify */}
                <motion.span 
                  variants={{
                    hover: {
                      clipPath: ["inset(100% 0% 0% 0%)", "inset(0% 0% 0% 0%)"],
                      transition: { duration: 1.2, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }
                    }
                  }}
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  className="absolute inset-0 rounded-full border border-[#7B2D16] pointer-events-none hidden sm:block"
                ></motion.span>
                
                <span className="relative z-10">{tag}</span>
              </span>
            ))}
          </motion.div>
        </Reveal>
        <Reveal delay={1.1}>
          <p className="text-[#7B2D16] font-bold text-[11px] sm:text-[13px] uppercase tracking-[0.15em] sm:tracking-[0.2em]">
            Stay for a day. Stay for a month. Stay for as long as your work requires.
          </p>
        </Reveal>
      </div>

      <div className="max-w-[1480px] mx-auto px-4 lg:px-8">

        {/* Section heading */}
        <div className="text-center mb-8">
          <Reveal delay={0.08}>
            <h2 className="font-display text-[28px] lg:text-[36px] font-normal text-[#1a1a1a] mb-3">
              Your Day Was Busy. Your Room Doesn't Have to Be.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-[#666] text-[14px] max-w-[520px] mx-auto leading-relaxed">
              Thoughtfully designed rooms with everything you need to switch off after a productive day.
            </p>
          </Reveal>
        </div>

        {/* Horizontal scroll slider with Navigation Arrows */}
        <div className="relative group/slider">
          
          {/* Left Arrow */}
          <button 
            onClick={() => scroll('left')}
            className="hidden [@media(hover:hover)]:flex absolute left-2 lg:-left-5 top-[40%] -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-md border border-[#eee] items-center justify-center text-[#1a1a1a] hover:bg-[#7B2D16] hover:text-white transition-all opacity-0 group-hover/slider:opacity-100"
            aria-label="Scroll left"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div ref={scrollRef} className="flex overflow-x-auto snap-x snap-mandatory gap-3 sm:gap-4 lg:gap-5 pb-8 pt-4 hide-scrollbar scroll-smooth -mx-4 px-4 sm:-mx-8 sm:px-8">
            {rooms.map((room, i) => (
              <RoomCard 
                key={room.id} 
                room={room} 
                index={i} 
                onPreview={(r) => setPreviewMedia({ type: 'image', src: r.image, title: r.name })}
              />
            ))}
          </div>

          {/* Right Arrow */}
          <button 
            onClick={() => scroll('right')}
            className="hidden [@media(hover:hover)]:flex absolute right-2 lg:-right-5 top-[40%] -translate-y-1/2 z-10 w-12 h-12 rounded-full bg-white shadow-md border border-[#eee] items-center justify-center text-[#1a1a1a] hover:bg-[#7B2D16] hover:text-white transition-all opacity-0 group-hover/slider:opacity-100"
            aria-label="Scroll right"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

      </div>

      {/* Fullscreen Room Image Preview Modal */}
      <MediaPreviewModal
        isOpen={!!previewMedia}
        onClose={() => setPreviewMedia(null)}
        media={previewMedia}
      />
    </section>
  )
}
