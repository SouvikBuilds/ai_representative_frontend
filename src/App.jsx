import { useCallback, useRef } from "react";
import Background from "./components/Background.jsx";
import Nav from "./components/Nav.jsx";
import { Contact, Footer, Hero, Honest, Journey, Marquee, Projects, Skills } from "./components/Sections.jsx";

export default function App() {
  const chatRef = useRef(null);

  const scrollToChat = useCallback(() => {
    document.getElementById("chat")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, []);

  const talk = useCallback(() => {
    scrollToChat();
    setTimeout(() => chatRef.current?.focus(), 500);
  }, [scrollToChat]);

  const ask = useCallback(
    (question) => {
      scrollToChat();
      chatRef.current?.ask(question);
    },
    [scrollToChat],
  );

  return (
    <>
      <Background />
      <Nav onTalk={talk} />
      <main className="overflow-x-clip">
        <Hero chatRef={chatRef} />
        <Marquee />
        <Projects onAsk={ask} />
        <Honest onAsk={ask} />
        <Skills />
        <Journey />
        <Contact onTalk={talk} />
      </main>
      <Footer />
    </>
  );
}
