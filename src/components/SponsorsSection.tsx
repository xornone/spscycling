import laTerrazzaLogo from "@/assets/sponsors/la-terrazza-badge.png";
import ffcLogo from "@/assets/sponsors/ffc-logo.svg";

const SponsorsSection = () => {
  return (
    <section
      id="partenaires"
      className="py-14 sm:py-20 md:py-24 px-5 sm:px-8 md:px-12 max-w-[1200px] mx-auto text-center"
    >
      <span className="section-tag">Partenaires</span>
      <h2 className="section-title">Nos partenaires</h2>
      <div className="divider-gradient mx-auto" />

      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-10 sm:gap-12 md:gap-20 mt-6 sm:mt-10">
        <a
          href="https://www.la-terrazza-teyran.fr/"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-col items-center gap-3 sm:gap-4 transition-transform duration-300 hover:scale-105"
        >
          <div className="p-2.5 sm:p-3 rounded-2xl glass-card border border-white/10 group-hover:border-sps-magenta/40 transition-colors shadow-lg">
            <img
              src={laTerrazzaLogo}
              alt="La Terrazza Pizz & Co"
              className="w-32 sm:w-36 md:w-44 h-auto rounded-xl object-contain"
            />
          </div>
          <span className="font-bebas text-xl sm:text-2xl md:text-3xl tracking-wide text-foreground group-hover:text-sps-pink transition-colors">
            La Terrazza · Pizz & Co
          </span>
        </a>

        <a
          href="https://www.ffc.fr/"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-col items-center gap-3 sm:gap-4 transition-transform duration-300 hover:scale-105"
        >
          <div className="p-2.5 sm:p-3 rounded-2xl glass-card border border-white/10 group-hover:border-sps-magenta/40 transition-colors shadow-lg">
            <div className="h-32 sm:h-36 md:h-44 flex items-center justify-center">
              <img
                src={ffcLogo}
                alt="Fédération Française de Cyclisme"
                className="h-[62%] w-auto object-contain"
              />
            </div>
          </div>
          <span className="font-bebas text-xl sm:text-2xl md:text-3xl tracking-wide text-foreground group-hover:text-sps-pink transition-colors">
            Fédération Française de Cyclisme
          </span>
          <span className="-mt-2 text-xs sm:text-sm uppercase tracking-[0.2em] text-muted-foreground">
            Club affilié
          </span>
        </a>
      </div>
    </section>
  );
};

export default SponsorsSection;
