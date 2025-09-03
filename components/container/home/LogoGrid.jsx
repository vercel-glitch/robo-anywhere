import Image from "next/image";
import Container from "../../common/Container";

const logos = [
  { id: 1, title: "skyscanner", imgSrc: "/st-images/skyscanner.webp" },
  { id: 2, title: "dow", imgSrc: "/st-images/dow.webp" },
  { id: 3, title: "offers", imgSrc: "/st-images/offers.webp" },
  { id: 4, title: "freshbooks", imgSrc: "/st-images/freshbooks.webp" },
  { id: 5, title: "aboutcom", imgSrc: "/st-images/aboutcom.webp" },
  { id: 6, title: "db", imgSrc: "/st-images/db.webp" },
  { id: 7, title: "copypress", imgSrc: "/st-images/copypress.webp" },
  { id: 8, title: "ipullrank", imgSrc: "/st-images/ipullrank.webp" },
  { id: 9, title: "outspoken", imgSrc: "/st-images/outspoken.webp" },
  { id: 10, title: "pointvisible", imgSrc: "/st-images/pointvisible.webp" },
  { id: 11, title: "hoth", imgSrc: "/st-images/hoth.webp" },
  { id: 12, title: "movedigital", imgSrc: "/st-images/movedigital.webp" },
  { id: 13, title: "webris", imgSrc: "/st-images/webris.webp" },
  { id: 14, title: "maxcdn", imgSrc: "/st-images/maxcdn.webp" },
  { id: 15, title: "imi", imgSrc: "/st-images/imi.webp" },
];
const LogoGrid = () => {
  return (
    <Container className="">
      <div className="">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 py-8">
          {logos.map((logo) => (
            <div className="border-primary border-l-4 rounded-lg">
            <div key={logo.id} className="h-20 flex items-center justify-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 border border-gray-100">
              <Image 
                className="h-full w-full object-contain filter  grayscale hover:grayscale-0 transition-all duration-300"
                src={logo.imgSrc}
                alt={logo.title}
                width={1000}
                height={1000}
              />
            </div>
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
};
export default LogoGrid;
