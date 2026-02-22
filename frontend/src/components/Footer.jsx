import footerImg from "../images/footer-image1.png";

export default function Footer() {
  return (
    <footer className="bg-white w-full mt-auto ">
      <img
        src={footerImg}
        alt="Footer"
        className="w-full h-100 object-cover "
      />
    </footer>
  );
}