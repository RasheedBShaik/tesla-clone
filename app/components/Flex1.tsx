import Image from "next/image";
import { MaxContainer } from "./Container";

const content = [
  {
    heading: "Current Offers",
    subheading: "Explore limited-time offers on Tesla vehicles.",
    url:
      "https://images.unsplash.com/photo-1648413653877-ade5eefd2f1b?w=600&auto=format&fit=crop&q=60",
  },
  {
    heading: "American Heroes",
    subheading:
      "$500 off for military, first responders, healthcare, teachers and students.",
    url:
      "https://images.unsplash.com/photo-1617654116857-a1d5e1ad2bfa?w=600&auto=format&fit=crop&q=60",
  },
];

const Flex1 = () => {
  return (
    <MaxContainer>
      <div className="flex flex-col md:flex-row gap-6 p-6">
        {content.map((item, index) => (
          <div key={index} className="flex flex-col md:flex-row w-full md:h-75 rounded-xl overflow-hidden shadow-lg">
            <div className="w-[70%] bg-white p-6 flex flex-col justify-center">
              <h2 className="text-2xl md:text-4xl font-bold mb-2">{item.heading}</h2>
              <p className="text-gray-700 text-sm md:text-base">{item.subheading}</p>
            </div>

            <div className="w-[30%] relative">
              <Image
                src={item.url}
                alt={item.heading}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 30vw"
              />
            </div>
          </div>
        ))}
      </div>
    </MaxContainer>
  );
};

export default Flex1;