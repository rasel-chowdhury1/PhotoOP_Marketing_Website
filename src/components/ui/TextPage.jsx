import Container from "./Container";

// Shared layout for text pages (privacy, terms, support, about...)
const TextPage = ({ title, intro, children }) => {
  return (
    <div>
      <div className="border-b border-line-color bg-surface-color">
        <Container className="max-w-[820px] py-12 sm:py-16">
          <h1 className="section-title">{title}</h1>
          {intro && <p className="body-text mt-4">{intro}</p>}
        </Container>
      </div>
      <Container className="max-w-[820px] py-12 sm:py-16">
        <div className="legal body-text">{children}</div>
      </Container>
    </div>
  );
};

export default TextPage;
