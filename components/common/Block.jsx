import Link from "next/link";
import Container from "./Container";
import Button from "./Button";

const Block = ({ title, desc, bgColor, btn, btnText,link }) => {
  return (
    <div
      className={`py-16 md:py-24 px-6 md:px-10 ${bgColor} border border-gray-50`}
    >
      <Container className="">
        <div className="px-0 md:px-20">
          <div className="flex flex-col space-y-4 md:space-y-6 items-center justify-center text-center">
            <p className="text-white text-2xl sm:text-3xl md:text-[40px] max-w-3xl font-medium leading-snug">
              {title}
            </p>

            <p className="text-white text-base sm:text-lg md:text-[20px] max-w-2xl">
              {desc}
            </p>

            {btn ? (
              <Button
                variant="secondary"
                size="lg"
                href={link}
                className="uppercase tracking-widest font-bold bg-white text-primary hover:bg-primary hover:text-white border-primary hover:border-white px-8 sm:px-10 md:px-14 py-3 sm:py-4 md:py-5"
              >
                {btnText}
              </Button>
            ) : (
              ""
            )}
          </div>
        </div>
      </Container>
    </div>
  );
};
export default Block;
