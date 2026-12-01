import { FaUserCircle } from "react-icons/fa";

const reviews = [
  {
    name: "Sarah Johnson",
    text: "“Amazing app! Identifying old coins has never been easier.”",
  },
  {
    name: "Michael Smith",
    text: "“Love discovering the history behind every coins!”",
  },
  {
    name: "Emily Brown",
    text: "“Makes coin collecting more exciting and enjoyable.”",
  },
];

export default function Reviews() {
  return (
    <section className="bg-gradient-to-r to-[#111111] from-[#201B0D] py-12 md:py-16">
      <div className="mycontainer">
        <h2 className="text-center text-[28px] font-bold text-white md:text-[32px]">
          User Reviews of AI Coin Identifier
        </h2>
        <p className="mx-auto mt-3 max-w-[600px] text-center text-base text-white md:text-[18px]">
          Trusted by collectors and enthusiasts worldwide. See how users
          identify coins faster with AI technology.
        </p>

        <div className="mt-20 grid gap-x-6 gap-y-20 md:grid-cols-3">
          {reviews.map(({ name, text }) => (
            <div
              key={name}
              className="relative rounded-b-[20px] rounded-t-[80px] border border-[#F4C4304D]/50 bg-[#FFFFFF1A]/30 px-6 pb-8 pt-16 text-center"
            >
              <FaUserCircle
                aria-hidden="true"
                className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#111] text-[76px] text-[#F4C430]"
              />
              <h3 className="text-xl font-bold text-white">{name}</h3>
              <p className="mx-auto mt-4 max-w-[180px] md:max-w-[180px] text-[16px] leading-snug text-[#FFFFFF]/50 md:text-base">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
