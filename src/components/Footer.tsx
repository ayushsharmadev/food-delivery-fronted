const Footer = () => {
  return (
    <div className="bg-orange-500 py-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-white px-4 md:px-0">
        <span className="text-3xl font-bold tracking-tight">
          ZaikaExpress
        </span>
        <span className="font-bold tracking-tight flex gap-4 mt-4 md:mt-0">
          <span className="cursor-pointer hover:underline">Privacy Policy</span>
          <span className="cursor-pointer hover:underline">Terms of Service</span>
        </span>
      </div>
    </div>
  );
};

export default Footer;
