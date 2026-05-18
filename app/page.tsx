'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Stars } from 'lucide-react';
import { Mali } from 'next/font/google';

// โหลดฟอนต์น่ารักๆ (Mali)
const fontMali = Mali({
  weight: ['400', '500', '600', '700'],
  subsets: ['thai', 'latin'],
});

// อัปเดตเส้นทางรูปภาพไปที่โฟลเดอร์ picpang
const memories = [
  {
    date: '25 มิถุนายน 2566',
    title: 'วันแรกที่เราได้เจอกัน 💜',
    image: '/picpang/IMG_1481.jpeg',
    desc: 'วันแรกที่กล้าที่ทักไปคุย แต่กลัวว่าจะมีคนคุยแล้วและกลัวเธอไม่ตอบ 🤣',
  },
  {
    date: 'มิถุนายน 2566',
    title: 'วันที่สองที่เจอกัน',
    image: '/picpang/IMG_3644.jpeg',
    desc: 'เธอแต่งตัววันสุนทรภู่ แอบไม่ได้บอกแต่วันนั้นน่ารักมาก 😘',
  },
  {
    date: '2 กันยายน 2566',
    title: 'ผ่านมา 2 เดือนใกล้จะ 3 เดือน',
    image: '/picpang/IMG_3958.png',
    desc: 'ตัดสินใจขอเป็นแฟน แต่ใจลึกๆก็ยังไม่กล้าเพราะกลัวว่าจะเร็วเกินไป',
  },
  {
    date: 'กันยายน 2566 ',
    title: 'แฟนได้ถือป้ายในขบวนพาเหรด',
    image: '/picpang/IMG_4010.jpeg',
    desc: 'แอบอยากอยู่ดูใกล้ๆ แต่เพราะความแอ็คของความเป็นตากล้องไม่กล้าเข้าใกล้ แต่แอบดูอยู่ไกลๆนะ 555',
  },
  {
    date: 'กันยายน 2566 ',
    title: 'แอบดูอยู่ห่างๆ',
    image: '/picpang/IMG_4012.jpeg',
    desc: 'เกิดจากอยู่คาบแนะแนวของจารย์นุชแล้วนั่งข้างหน้าต่าง และเธอกำลังรอเรียนพละ',
  },
  {
    date: 'กันยายน 2566 ',
    title: 'คาสายด้วยกันครั้งแรก',
    image: '/picpang/IMG_4607.png',
    desc: 'ก็ไม่รู้จะคาด้วยทำไม แต่รู้สึกหึงกลัวว่าจะคุยกับใครไหม 555',
  },
  {
    date: '13 พฤศจิกายน 2566 ',
    title: 'งานชักพระ',
    image: '/picpang/IMG_Eiei.jpeg',
    desc: 'มาดูวงพัทลุงด้วยกัน ขอให้เธอมาด้วย แล้วความพีคคือพาเค้าวิ่งเพราะคนตีกันหน้าเวที 555',
  },
  {
    date: 'พฤศจิกายน 2566 ',
    title: 'ลอยกระทงปีแรก',
    image: '/picpang/IMG_5800.jpeg',
    desc: 'อยากไปลอยกระทงด้วยกัน แต่ไม่มีใครพาเธอมาแต่ตอนนั้นเค้ายังไม่รู้ว่าบ้านเธออยู่ไหน หวุดหวิดมาก',
  },
  {
    date: '1 ธันวาคม 2566 ',
    title: 'ทัศนศึกษา',
    image: '/picpang/IMG_5928.jpeg',
    desc: 'ไปให้อาหารกวางที่ทัศนศึกษาชุมพร โดนแม่เกรียวแซวยับ',
  },
  {
    date: 'ธันวาคม 2566 ',
    title: 'งานปีใหม่',
    image: '/picpang/IMG_6369.png',
    desc: 'ให้ของขวัญปีใหม่ เป็นแคร์แบร์สีม่วงเพราะเธอบอกชอบแคร์แบร์สีม่วง',
  },
  {
    date: '1 มกราคม 2567 ',
    title: 'เคาว์ดาวน์ปีใหม่',
    image: '/picpang/IMG_6401.jpeg',
    desc: 'ไม่มีโมเมนต์นั่งดูพลุหวานๆ มีแต่สร้างความรำคาญให้ชาวบ้าน 555',
  },
  {
    date: 'มกราคม 2567 ',
    title: 'ไปเที่ยวเซนทรัล ดูหนังด้วยกันครั้งแรก',
    image: '/picpang/IMG_6554.png',
    desc: 'พาไปหนังเรื่อง "เหมรย" และก็รู้ว่าเธอเป็นคนกลัวมั้กๆ ขอโทษที่แซวค้าบบ',
  },
  {
    date: '5 กุมภาพันธ์ 2567 ',
    title: 'โรงเรียนเลิกไวพาแง้นไปโลตัสไชยา',
    image: '/picpang/IMG_itim.png',
    desc: 'แฟนอยากกินไอติมงั่มๆ แอบแม่ไปเที่ยวอิอิ',
  },
  {
    date: 'กุมภาพันธ์ 2567 ',
    title: 'ของขวัญวันวาเลนไทน์',
    image: '/picpang/pigmoo.png',
    desc: 'แลกกับเจ้าอุ๋งๆ ได้น้องหมูกลับมาอิอิ',
  },
  {
    date: '2 มีนาคม 2567 ',
    title: 'ไปเที่ยวเซนทรัลครั้งที่สอง',
    image: '/picpang/central2.png',
    desc: 'ไปดูพี่นาคม้าง น่าจะใช่แหละเนอะๆ 55',
  },
  {
    date: '7 เมษายน 2567 ',
    title: 'ไปเที่ยวเซนทรัลครั้งที่สาม',
    image: '/picpang/central3.jpeg',
    desc: 'ไปกันสองคนโดยไม่มีใครขวางคอ ควินๆสุดๆ',
  },
  {
    date: 'เมษายน 2567 ',
    title: 'ลองกินเตี๋ยวน้ำตกที่คลองไทรครั้งแรก',
    image: '/picpang/firstteaw.png',
    desc: 'ดูจากหน้าน่าจะหิวแหละ ชิมิ',
  },
  {
    date: '16 พฤษภาคม 2567 ',
    title: 'เด็กเปิดเทอม ม.5',
    image: '/picpang/openterm67.png',
    desc: 'อยากมีโมเมนต์ไปรับแฟนกลับจากเรียนเสร็จบ้าง เพราะตัวเองจบแล้วและจบด้วยกันการเตี๋ยวว',
  },
  {
    date: ' พฤษภาคม 2567 ',
    title: 'มารับแฟนอีกแล้วว',
    image: '/picpang/openterm672.png',
    desc: 'ไปรับแฟนเพราะคิดถุงงง เลยพามาจบที่กินข้าวผัดแฟนเขี่ยข้าว 55',
  },
  {
    date: '9 มิถุนายน 2567 ',
    title: 'ซื้อน้ำปั่น',
    image: '/picpang/klongsai.png',
    desc: 'พาไปนั่งเล่น อบต คลองไทร และจบด้วยการซื้อน้ำป้าปาด',
  },
  {
    date: 'มิถุนายน 2567 ',
    title: 'แวะกินเตี๋ยวป้าปาน',
    image: '/picpang/praphom.png',
    desc: 'เค้าอยากกินเตี๋ยวป้าปาน แต่แฟนไม่กินด้วยนั่งรอนะสู้ๆ 55',
  },
  {
    date: '14 กรกฎาคม 2567 ',
    title: 'เจอกันหลังรับน้องเสร็จ',
    image: '/picpang/rabnong.png',
    desc: 'ตอนนั้นเค้าจิตใจอารมณ์เศร้า เพราะยังปรับตัวไม่ได้กับการเข้ามหาลัย แต่ได้เจอเธอเป็นการฮีลใจสุดๆ และทรงผมในรูปสวยมาก',
  },
  {
    date: '11 สิงหาคม 2567 ',
    title: 'เจอกันที่เดิมที่เก่าคร้าบบ',
    image: '/picpang/sleepcute.png',
    desc: 'แหนะ ทำว่าหลับหรือง่วงจริงก็มิลู้ววว ',
  },
  {
    date: 'สิงหาคม 2567 ',
    title: 'มาซีเจ',
    image: '/picpang/lipcj.png',
    desc: 'แฟนกำลังเลือกของแถม และพนักงานคุมหลังอยู่วว',
  },
  {
    date: '14 กันยายน 2567 ',
    title: 'เซนทรัลอีกเช่นเคย',
    image: '/picpang/soycentral.png',
    desc: 'แฟนกำลังยืนเลือกสร้อยคอ แต่ก็ไม่ได้ใช่ไหมเพราะเหมือนจะไม่มีอันที่ถูกใจ',
  },
  {
    date: '27 ตุลาคม 2567 ',
    title: 'มาดูหนังที่โลตัสครั้งแรก',
    image: '/picpang/firstlotus.png',
    desc: 'แฟนค่อนข้างหน้าตึงนิดนึงคั้บๆ อาจเป็นเพราะขับเร็วไปไหมไม่แน่ใจเลยคั้บ',
  },
  {
    date: 'ตุลาคม 2567 ',
    title: 'นั่งชิงช้าด้วยกัน',
    image: '/picpang/funchingcha.png',
    desc: 'แฟนหน้ายิ้มมากครับได้แกล้งเด็กร้อง 555 และก็รีบลงครับเพราะฝนตกทั้งที่รอขึ้นใหม่ได้เค้าขอโทษเพราะเค้าไม่รู้ว่าขึ้นได้อีก 55',
  },
  {
    date: '15 พฤศจิกายน 2567 ',
    title: 'ลอยกระทงด้วยกันครั้งที่สอง',
    image: '/picpang/loykrathong2.png',
    desc: 'ชวนมาลอยกระทงอีกเช่นเคยคั้บ แฟนทำกระทงเองด้วยยย และที่สำคัญโดนพ่อค้าซูชิขายแซลม่อนโรยหน้าป๊าดโถ่',
  },
  {
    date: '16 มีนาคม 2568 ',
    title: 'แฟนอวดเล็บค้าบบบ',
    image: '/picpang/leftsuay.png',
    desc: 'งามแต้ๆเบยยย',
  },
  {
    date: 'มีนาคม 2568 ',
    title: 'ฟิลเตอร์ค่อนข้างจะแกงคร้าบบ',
    image: '/picpang/teawfilyer.png',
    desc: 'พาแฟนมากินเตี๋ยวน้ำตกที่คลองไทรอีกเช่นเคย',
  },
  {
    date: '25 เมษายน 2568 ',
    title: 'มาปั่นจักรยาน',
    image: '/picpang/lingaeng.png',
    desc: 'แฟนพาลิงออกมาเล่นพอดีคั้บบ',
  },
  {
    date: '25 เมษายน 2568 ',
    title: 'ปั่นๆสองขาปั่นๆ',
    image: '/picpang/bikepror.jpeg',
    desc: 'แฟนพาทัวร์คร้าบบ แง้นๆ',
  },
  {
    date: '4 พฤษภาคม 2568 ',
    title: 'แฟนยอมกินป้าปานด้วยแล้วว',
    image: '/picpang/papansuccess.png',
    desc: 'แฟนกินไม่หมด เลยแบ่งให้กินเพิ่มอิ่มๆเลย',
  },
  {
    date: '22 มิถุนายน 2568 ',
    title: 'พามากินร้านใหม่ข้าวหมูแดงหมูกรอบ',
    image: '/picpang/moohdaeng.png',
    desc: 'แฟนบอกอร่อยมาก แต่ครั้งที่สองไม่ค่อยอร่อยแล้วเนอะ แต่ตอนนี้ร้านปิดไม่ขายข้าวแบ้วววว แงง',
  },
  {
    date: 'มิถุนายน 2568 ',
    title: 'กินเนื่องในโอกาสอยากกิน',
    image: '/picpang/aka.png',
    desc: 'จะไปกินอัลติเมทแต่คนเยอะในตอนนั้น และก็พาแง้นดูร้านรอบเมืองปิดบ้างคนเยอะบ้าง สรุปจบที่เซนทรัลอีกเช่นเคย',
  },
  {
    date: '14 กันยายน 2568 ',
    title: 'แฟนยิ้มแย้มได้กินไอติมฝนๆ',
    image: '/picpang/rainitim.png',
    desc: 'ไปกินเตี๋ยวละจบด้วยไอติม และพากลับท่าฉางที่เปียกทั้งตัว ขอโทษเธอนะที่พาไปเปียก',
  },
  {
    date: '10 ตุลาคม 2568 ',
    title: 'ได้กินอัลตเมทสักที',
    image: '/picpang/ultimate.png',
    desc: 'แฟนยิ้มแฉ่ง เพราะเค้าเลี้ยงงงง แฮะๆๆ',
  },
  {
    date: 'ตุลาคม 2568 ',
    title: 'น่ากินๆ',
    image: '/picpang/giftfruit.png',
    desc: 'แฟนซื้อมาฝากหลังจากไปขายของ ถือว่ารางวัลนักปั่นลงข้างทางดีเด่นก่อนหน้านั้น เริ่่ดเลยแหละ 55',
  },
  {
    date: '5 พฤศจิกายน 2568 ',
    title: 'ลอยกระทงด้วยกันปีที่ 3',
    image: '/picpang/loykrathong3.png',
    desc: 'รูปค่อนข้างเริ่ด ปีนี้ไม่มีเพื่อนมาลอยด้วยเลยต้องถ่ายกันเอง',
  },
  {
    date: '21 ธันวาคม 2568 ',
    title: 'ไปกินซัน ซัน ชาบู',
    image: '/picpang/sunsun.png',
    desc: 'ชวนไปกินเพราะเค้าอยากกิน ไม่ได้ถามความอยากเธอสักเท่าไหร่ แต่จบด้วยกันถ่ายรูปในตู้ และเซอร์ไพรส์เสื้อฮู้ดก่อนจะรู้ตัวว่าซื้อให้เค้าค่อนข้างนอยด์คั้บ 55',
  },
  {
    date: '15 กุมภาพันธ์ 2569 ',
    title: 'ได้ลองกล้องโทรศัพท์ใหม่คั้บ',
    image: '/picpang/newphone.png',
    desc: 'แฟนค่อนข้างน่ารักคั้บ หลังไม่ค่อยเจอกันนาน',
  },
  {
    date: '17 กุมภาพันธ์ 2569 ',
    title: 'แฟนใส่ชุดกี่เพ้า',
    image: '/picpang/rmuay.jpeg',
    desc: 'ชอบคั้บ สาวหมวยสเต๊กเบย',
  },
];

export default function CuteSurprisePage() {
  const [isStarted, setIsStarted] = useState(false);

  const handleStart = () => {
    setIsStarted(true);
  };

  if (!isStarted) {
    return (
      <div className={`relative flex flex-col items-center justify-center min-h-screen bg-white overflow-hidden ${fontMali.className}`}>
        {/* Pastel Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100 via-white to-pink-50 opacity-70"></div>
        <div className="absolute -top-20 -left-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-60 animate-pulse"></div>
        <div className="absolute bottom-10 -right-10 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-[80px] opacity-60 animate-pulse delay-700"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative z-10 p-10 bg-white/60 backdrop-blur-xl rounded-[3rem] shadow-[0_20px_50px_rgba(168,85,247,0.1)] border border-purple-100 text-center max-w-md mx-4"
        >
          <motion.div
            animate={{ y: [0, -8, 0], scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2.5 }}
            className="flex justify-center mb-6"
          >
            <Heart className="w-20 h-20 text-purple-400 fill-purple-300 drop-shadow-md" />
          </motion.div>
          <h1 className="text-4xl font-bold text-purple-700 mb-4">
            For Pang 💜
          </h1>
          <p className="text-purple-500/80 mb-10 text-lg">
            พร้อมจะเปิดดูความทรงจำของเราหรือยัง
          </p>
          <button
            onClick={handleStart}
            className="relative group px-10 py-4 bg-gradient-to-r from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 text-white font-semibold rounded-full shadow-[0_8px_25px_rgba(192,132,252,0.4)] hover:shadow-[0_12px_35px_rgba(192,132,252,0.6)] transition-all duration-300 transform hover:-translate-y-1"
          >
            <span className="relative z-10 flex items-center gap-2 text-xl">
              <Stars className="w-6 h-6" /> เปิดกล่องความทรงจำ
            </span>
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[#FAFAFA] text-gray-800 selection:bg-purple-200 overflow-hidden relative ${fontMali.className}`}>

      {/* Ambient Pastel Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[40%] h-[40%] bg-purple-100/50 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[40%] h-[40%] bg-pink-100/50 rounded-full blur-[100px]"></div>
      </div>

      <main className="relative z-10 max-w-5xl mx-auto py-20 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <h2 className="text-5xl sm:text-6xl font-extrabold text-purple-700 mb-6 drop-shadow-sm">
            Our Journey
          </h2>
          <p className="text-xl text-purple-400 font-medium">
            เดินทางมาด้วยกันจนถึงวันนี้เลยนะ
          </p>
        </motion.div>

        <div className="relative">
          {/* Soft Purple Timeline Line */}
          <div className="absolute left-6 md:left-1/2 transform md:-translate-x-1/2 w-[3px] h-full bg-gradient-to-b from-purple-100 via-purple-300 to-purple-100 rounded-full"></div>

          {memories.map((memory, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className={`mb-24 md:flex items-center justify-between w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >

              {/* Cute Dot */}
              <div className="absolute left-6 md:left-1/2 transform -translate-x-1/2 w-5 h-5 bg-purple-500 rounded-full shadow-[0_0_0_6px_rgba(255,255,255,1)] ring-4 ring-purple-100 z-10"></div>

              {/* White Glassmorphism Card */}
              <div className="ml-16 md:ml-0 md:w-[45%]">
                <div className="group bg-white p-6 sm:p-8 rounded-[2.5rem] shadow-[0_10px_40px_rgba(200,200,200,0.2)] border border-purple-50 hover:shadow-[0_15px_50px_rgba(168,85,247,0.15)] hover:-translate-y-2 transition-all duration-500">

                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-5 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-bold tracking-wide">
                      {memory.date}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-800 mb-5">{memory.title}</h3>

                  {/* Image Container */}
                  <div className="relative w-full h-64 sm:h-80 mb-6 rounded-[2rem] overflow-hidden shadow-inner bg-purple-50">
                    <img
                      src={memory.image}
                      alt={memory.title}
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/600x400/F3E8FF/9333EA?text=Our+Memory' }}
                    />
                  </div>

                  <p className="text-gray-500 leading-relaxed text-lg">
                    {memory.desc}
                  </p>
                </div>
              </div>

              <div className="hidden md:block md:w-[45%]"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center mt-32 pb-12"
        >
          <Heart className="w-12 h-12 text-pink-400 fill-pink-200 mx-auto mb-6 animate-pulse" />
          <p className="text-3xl text-purple-600 font-bold mb-10">ขอบคุณที่อยู่ด้วยกันนะ ไม่รู้จะได้รับของขวัญนี้เมื่อไหร่แต่ของให้เราทั้งสองรักกันตลอดไปและสร้างอนาคตไปด้วยกัน</p>
          <p className="text-base text-gray-400">Made with love by Khet Pathomphon Pankhachen</p>
          <p className="text-base text-gray-400">Webproject Finish In 30-March-2026</p>
        </motion.div>
      </main>
    </div>
  );
}