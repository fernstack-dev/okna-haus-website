"use client";

import Image from "next/image";

const cards = [
  {
    id: 1,
    title: "Установка\nпластиковых окон",
    text: "Устанавливаем пластиковые окна Rehau от проверенного производителя с гарантией качества",
    img: "/assets/images/block1card1.png",
    icon: "/assets/icons/window.svg",
  },
  {
    id: 2,
    title: "Остекление балконов\nи лоджий",
    text: "Занимаемся остеклением и отделкой балконов и лоджий. Теплое и холодное остекление, изготовление выносов и крыш. Беремся за сложные объекты",
    img: "/assets/images/block1card2.png",
    icon: "/assets/icons/window2.svg",
  },
  {
    id: 3,
    title: "Остекление\nкоттеджей и дач",
    text: "Остекление и отделка под ключ: от коттеджей и дач до террас и беседок. Выделяем личного технолога под каждый объект",
    img: "/assets/images/block1card3.png",
    icon: "/assets/icons/home.svg",
  },
  {
    id: 4,
    title: "Остекление\nкорпоративных объектов",
    text: "Реализуем сложные проекты по остеклению торговых центров, ресторанов, производственных помещений и офисов",
    img: "/assets/images/block1card4.png",
    icon: "/assets/icons/building.svg",
  },
];

const HomeBlock1 = () => {
  return (
    <section className="w-full bg-[#f5f6f8] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-[#2F2F51] mb-16">
          Наши услуги
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group cursor-pointer relative overflow-hidden rounded-xs bg-white min-h-[220px] flex items-stretch transition-all duration-300 hover:shadow-xl"
            >
              <div className="absolute inset-0">
                <Image
                  src={card.img}
                  alt=""
                  fill
                  className="object-cover scale-110 object-right"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
              </div>

              <div className="relative z-10 p-8 m-8 flex flex-col justify-between max-w-[65%]">
                <div>
                    <div className="flex items-center">
                        <span className="mb-4">
                            <Image
                            src={card.icon}
                            alt=""
                            width={66}
                            height={66}
                            className="mr-4"
                            />
                        </span>

                        <span className="text-2xl font-semibold text-[#2F2F51] whitespace-pre-line mb-3">
                            {card.title}
                        </span>
                    </div>


                    <p className="text-sm text-gray-600 leading-relaxed">
                        {card.text}
                    </p>
                </div>
              </div>

              {/* ARROW */}
              <div className="absolute bottom-6 right-6 z-10">
                <Image
                  src="/assets/icons/arrow.svg"
                  alt=""
                  width={48}
                  height={48}
                  className="fill-current transition-all duration-300 group-hover:text-orange-600 text-white"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeBlock1;