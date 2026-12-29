
export const SectionBackground = ({ image, opacity = 65 }) => {
  return (
    <>
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      />

      <div
        className="absolute inset-0 -z-10 bg-[#DED2B9]"
        style={{
          opacity: opacity / 100,
        }}
      />
    </>
  );
};
