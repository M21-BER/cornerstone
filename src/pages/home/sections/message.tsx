import chairmanImg from "@/assets/images/yonas.png";
import logo from "@/assets/images/logo1.png";

function Message() {
  return (
    <section className="py-16! lg:py-24!">
      <div className="container mx-auto px-6">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_0.9fr]">
          {/* LEFT */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="mb-2 block text-lg font-semibold text-[#2d3294]">
                A Message from
              </span>

              <h2 className="mb-8! text-4xl font-bold text-[#2d3294] md:text-6xl">
                Our Chairman
              </h2>

              <div className="max-w-3xl space-y-5 text-sm leading-7 text-[#2d3294] md:text-base">
                <p>
                  Dear Partners, Clients, and Stakeholders, It is my great
                  pleasure to welcome you to Ovid Trade House, a key pillar of
                  the Ovid Holding's commitment to excellence, innovation, and
                  sustainable growth.
                </p>

                <p>
                  Since our inception in 2018, we have made significant strides
                  in bridging local excellence with global opportunities, driven
                  by our unwavering dedication to quality, integrity, and
                  service.
                </p>

                <p>
                  We are dedicated to driving economic development through our
                  strategic initiatives in local supply, import, export,
                  logistics, and investment. Our achievements, from job creation
                  to global market expansion, reflect our talented team's hard
                  work and dedication.
                </p>

                <p>
                  Looking ahead, our vision is to be a premier provider of
                  integrated services in Africa by 2030. We are committed to
                  sustainable growth, technological advancement, and maintaining
                  the highest standards of excellence.
                </p>

                <p>
                  Thank you for your trust and support. Together, we will build
                  a brighter future.
                </p>
              </div>
            </div>

            {/* SIGNATURE + LOGOS */}
            <div className="mt-12! flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="text-[#2d3294]">
                <p className="mb-2">Warmest regards,</p>

                <h4 className="text-lg font-semibold">Yonas Tadesse</h4>

                <p>Chairman and Ovid Holding CEO</p>

                <p>Ovid Trade House</p>
              </div>

              <div className="flex items-center gap-6">
                <img
                  src={logo}
                  alt="Ovid Holding"
                  className="h-16 object-contain"
                />

                <img
                  src={logo}
                  alt="Ovid Trade House"
                  className="h-16 object-contain"
                />
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col items-center">
            <img
              src={chairmanImg}
              alt="Yonas Tadesse"
              className="max-h-[550px] w-full object-contain"
            />

            <div className="mt-6 text-center text-[#2d3294]">
              <h3 className="text-2xl font-bold">
                Chairman & Ovid Holding CEO
              </h3>

              <h4 className="mt-2 text-3xl font-bold">Mr. Yonas Tadesse</h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Message;
