import { Link, Image, MONITORING_SCREEN, TEAM, BELL, CLOUD, ANALYTICS, Navbar, Footer, CONTENT, REGISTER } from "@/app/routes/page";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white overflow-hidden">
      <Navbar text={CONTENT.navbar.links.getStarted} />

      {/* Hero Section */}
      <section className="flex-1 container mx-auto px-6 flex flex-col md:flex-row items-center justify-between py-16">
        <div className="max-w-lg">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            {CONTENT.home.hero.title}
          </h1>

          <p className="mt-4 text-lg text-gray-600">{CONTENT.home.hero.subtitle}</p>

          <div className="mt-6 flex space-x-4">
            <Link href={REGISTER} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700" >
              {CONTENT.home.hero.ctaStart}
            </Link>
            <Link href="#features" className="px-6 py-3 border border-gray-300 rounded-lg hover:border-blue-600" >
              {CONTENT.home.hero.ctaLearn}
            </Link>
          </div>
        </div>

        <div className="mt-10 md:mt-0 md:ml-10">
          <Image src={MONITORING_SCREEN} alt="MonitorMyAPI Dashboard" width={500} height={281} className="rounded-xl shadow-lg" style={{ height: "auto", width: "100%" }} priority />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="bg-gray-50 py-16 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            {CONTENT.home.features.title}
          </h2>

          <p className="text-gray-600 mt-2">{CONTENT.home.features.subtitle}</p>

          <div className="grid md:grid-cols-3 gap-10 mt-10">
            {CONTENT.home.features.items.map((item, idx) => (
              <div key={idx} className="p-6 bg-white rounded-xl shadow hover:shadow-md transition" >
                <Image src={ item.icon === "BELL" ? BELL : item.icon === "ANALYTICS" ? ANALYTICS : CLOUD } alt={item.title} width={100} height={100} className="mx-auto" style={{ height: "auto", width: "auto" }} />
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-gray-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container mx-auto py-16 px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-900">{CONTENT.home.about.title}</h2>

        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          {CONTENT.home.about.description}
        </p>

        <Image src={TEAM} alt="Team collaboration" width={600} height={350} className="mt-8 rounded-xl shadow-lg mx-auto" style={{ height: "auto", width: "auto" }} />
      </section>

      <Footer text={CONTENT.footer.text} />
    </div>
  );
}
