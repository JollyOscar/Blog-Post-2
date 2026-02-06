import { useEffect, useRef } from 'react';
import { Calendar, User, ArrowUp, Quote, ExternalLink } from 'lucide-react';

function App() {
  const sectionsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    sectionsRef.current.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setRef = (index: number) => (el: HTMLElement | null) => {
    sectionsRef.current[index] = el;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Header */}
      <header className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/10 to-slate-900" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent" />
        
        <div className="relative mx-auto max-w-4xl px-6 py-20 md:py-28">
          <div className="flex flex-col items-center text-center">
            <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-4 py-1.5 text-sm font-medium text-indigo-300 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
              Technology & AI
            </span>
            
            <h1 className="mb-8 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              AI Chatbots Is Probably the{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                "Future"
              </span>
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span className="font-medium text-slate-200">Jaedon Nixon</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>February 3rd, 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-3xl px-6 py-16">
        {/* Introduction */}
        <section
          ref={setRef(0)}
          className="opacity-0 translate-y-8 transition-all duration-700 ease-out"
        >
          <p className="text-xl leading-relaxed text-slate-700 md:text-2xl">
            The idea behind AI technical support is very compelling, offering a vision of 
            instantaneous help for anyone at any given second. However, that vision comes 
            with many hurdles. While I'm not convinced we're there yet, some current instances 
            look promising.
          </p>
        </section>

        {/* Section 1: Klarna */}
        <section
          ref={setRef(1)}
          className="mt-16 opacity-0 translate-y-8 transition-all duration-700 ease-out delay-100"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100">
              <span className="text-lg font-bold text-indigo-600">01</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              Klarna's Quick Start and Rollback on AI Support
            </h2>
          </div>
          
          <div className="prose prose-lg prose-slate max-w-none">
            <p>
              A fintech company and digital bank named <strong>Klarna</strong>, which provides 
              "buy now, pay later" (BNPL) services, "over-pivoted" into AI customer support 
              early in 2024. They're claiming that their AI agent is doing the same work as 
              <span className="mx-1 rounded-md bg-amber-100 px-2 py-0.5 font-semibold text-amber-800">
                700 full-time employees
              </span>{" "}
              (equivalent to 853 people in terms of productivity) and has saved the company{" "}
              <span className="mx-1 rounded-md bg-green-100 px-2 py-0.5 font-semibold text-green-800">
                $60 million
              </span>.
            </p>
            
            <p>
              The amount of money that AI is saving companies is mind-boggling, and they're 
              also cutting tons of employees off their payrolls. This seems like a no-brainer 
              for any company that can make it work.
            </p>
            
            <p>
              However, Klarna actually pivoted back a bit on the AI side of things in fear of 
              customer complaints. AI is amazing for handling simple issues like resetting 
              passwords or basic transactions, but it can cause immense frustration with harder, 
              more nuanced questions.
            </p>

            <blockquote className="my-8 border-l-4 border-indigo-500 bg-slate-50 p-6 italic text-slate-700">
              <Quote className="mb-3 h-6 w-6 text-indigo-400" />
              "Customers should always have the option to speak with a human."
              <footer className="mt-3 text-sm font-medium text-slate-500 not-italic">
                — Sebastian Siemiatkowski, CEO of Klarna
              </footer>
            </blockquote>
            
            <p>
              I think that's a really good idea right now, but I'm not sure if that will 
              actually be needed, say, 5, 10, or 20 years from now. AI might be indistinguishable 
              from a human over the phone at that point—it may even be more helpful than talking 
              to an actual human customer service representative.
            </p>
          </div>
        </section>

        {/* Section 2: How People Feel */}
        <section
          ref={setRef(2)}
          className="mt-16 opacity-0 translate-y-8 transition-all duration-700 ease-out delay-200"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100">
              <span className="text-lg font-bold text-purple-600">02</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              How the People are Actually Feeling
            </h2>
          </div>
          
          <div className="prose prose-lg prose-slate max-w-none">
            <p>
              The feeling I get when I use an AI chatbot for customer service currently isn't 
              a good one, unless the issue I'm experiencing is pretty cut and dry. The chatbots 
              just don't seem to have much fluidity when it comes to complex problems, and it 
              seems like a lot of other customers are feeling the same way.
            </p>
            
            <p>
              As it turns out, it's not just a feeling! Recent reports show that this is a 
              widespread problem. Almost{" "}
              <span className="mx-1 rounded-md bg-red-100 px-2 py-0.5 font-semibold text-red-800">
                1 in 5 people
              </span>{" "}
              who have used AI for customer service felt they got absolutely zero benefit from 
              the experience.
            </p>
            
            <div className="my-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-white">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-500/20">
                  <span className="text-2xl font-bold text-red-400">4x</span>
                </div>
                <div>
                  <p className="text-lg font-semibold">AI is failing in customer service</p>
                  <p className="mt-1 text-slate-300">
                    AI is actually failing in customer service{" "}
                    <span className="font-bold text-white">four times more often</span> than 
                    it fails at other tasks. We're being told this is the future of convenience, 
                    but right now, the stats show that consumers actually rank these support bots 
                    as one of the <span className="font-bold text-white">least convenient</span>{" "}
                    ways to get help.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: The Verdict */}
        <section
          ref={setRef(3)}
          className="mt-16 opacity-0 translate-y-8 transition-all duration-700 ease-out delay-300"
        >
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100">
              <span className="text-lg font-bold text-emerald-600">03</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 md:text-3xl">
              The Verdict
            </h2>
          </div>
          
          <div className="prose prose-lg prose-slate max-w-none">
            <p>
              If I'm already frustrated with a tech issue and then I get an AI on the other 
              side of the phone, I'm just not going to be happy. The current state of AI in 
              support positions just isn't impressive.
            </p>
            
            <p>
              I can definitely see a bright future where I could feel quite the opposite, though. 
              But today is not that day, and there is much-needed improvement before that happens. 
              AI just isn't there yet for on-call support—unless your issue is as simple as 
              locking your keys inside your house.
            </p>
          </div>

          {/* Final thought card */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-center text-lg font-medium italic text-slate-600">
              "AI might be indistinguishable from a human over the phone at that point—it may 
              even be more helpful than talking to an actual human customer service representative."
            </p>
          </div>
        </section>

        {/* References */}
        <section
          ref={setRef(4)}
          className="mt-20 opacity-0 translate-y-8 transition-all duration-700 ease-out delay-400"
        >
          <h3 className="mb-6 text-xl font-bold text-slate-900">References</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-indigo-300 hover:bg-indigo-50/30">
              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div>
                <p className="text-sm text-slate-600">
                  Doerer, K. (2025, November 20). <em>Klarna says its AI agent is doing the work of 853 employees</em>. CX Dive.
                </p>
                <a 
                  href="https://www.customerexperiencedive.com/news/klarna-says-ai-agent-work-853-employees/805987/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  View source
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-indigo-300 hover:bg-indigo-50/30">
              <ExternalLink className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
              <div>
                <p className="text-sm text-slate-600">
                  Qualtrics, LLC. (2025, October 7). <em>AI-powered customer service fails at four times the rate of other tasks</em>. PR Newswire.
                </p>
                <a 
                  href="https://www.prnewswire.com/news-releases/ai-powered-customer-service-fails-at-four-times-the-rate-of-other-tasks-302576858.html" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  View source
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </li>
          </ul>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-slate-500">
            Written by <span className="font-medium text-slate-700">Jaedon Nixon</span>
          </p>
          <p className="mt-2 text-sm text-slate-400">
            February 3rd, 2026
          </p>
        </div>
      </footer>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 flex h-12 w-12 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg transition-all hover:scale-110 hover:bg-slate-800 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-5 w-5" />
      </button>
    </div>
  );
}

export default App;
