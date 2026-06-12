import team from "@/assets/images/team.jpg";
function Team() {
  const teamMembers = [
    {
      id: 1,
      name: "Biniam Beyene",
      position: "CEO",
      image: team,
    },
    {
      id: 2,
      name: "Natnael Misker",
      position: "Import & Local Supply Director",
      image: team,
    },
    {
      id: 3,
      name: "Mr Birhanu Shewarega",
      position: "Finance Director",
      image: team,
    },
    {
      id: 4,
      name: "Ms Mahder Beyene",
      position: "HR & Admin Director",
      image: team,
    },
  ];

  return (
    <section className="py-24!">
      <div className="container mx-auto px-6!">
        {/* Header */}
        <div className="text-center mb-14!">
          <span className="inline-flex items-center gap-2 px-5! py-2! text-xs font-semibold tracking-wider uppercase text-[#2d3294] dark:text-[#2a60d3] bg-[#2d3294]/10 dark:bg-[#2a60d3]/10 rounded-full">
            Our Trading Management Team
          </span>

          <h2 className="mt-5! text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Leadership That Drives Growth
          </h2>

          <p className="mt-3! text-gray-600 dark:text-gray-400 max-w-2xl! mx-auto!">
            Meet the experienced professionals behind our operations, strategy,
            and global trade execution.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8! mb-20!">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group relative bg-white dark:bg-[#0f1e36] rounded-2xl overflow-hidden border border-gray-100 dark:border-[#1a2e4c] shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden bg-gray-100 dark:bg-[#1a2e4c]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Content */}
              <div className="p-6! text-center">
                <h3 className="text-lg font-semibold text-[#2d3294] dark:text-white group-hover:text-[#2a60d3] transition-colors">
                  {member.name}
                </h3>

                <p className="mt-1! text-sm text-gray-600 dark:text-gray-400">
                  {member.position}
                </p>

                {/* subtle underline animation */}
                <div className="mx-auto! mt-4! h-[2px] w-0 bg-[#2d3294] dark:bg-[#2a60d3] group-hover:w-16 transition-all duration-500" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          {/* Text Card */}
          <div className="bg-white dark:bg-[#0f1e36] rounded-2xl p-10! border border-gray-100 dark:border-[#1a2e4c] shadow-sm hover:shadow-lg transition-all duration-300">
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              At Ovid Trade House, we have a dedicated team of over 100 industry
              experts. Our professionals bring diverse skills in trading,
              logistics, and customer service, working together to deliver
              top-tier solutions. We pride ourselves on a culture of teamwork,
              innovation, and continuous growth, ensuring exceptional value and
              satisfaction for our clients and partners.
            </p>
          </div>

          {/* Stats Card */}
          <div className="flex items-center justify-center lg:justify-start">
            <div className="text-center lg:text-left">
              <div className="text-6xl font-extrabold text-[#2d3294] dark:text-[#2a60d3] leading-none">
                30+
              </div>

              <div className="mt-2 text-gray-600 dark:text-gray-400 text-sm tracking-wide">
                Industry Experts
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Team;
