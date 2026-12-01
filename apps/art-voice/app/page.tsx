import { demoContribution, getDemoArtwork } from "../server/demo-artwork";

export default function ArtVoicePage() {
  const { artwork, interpretation } = getDemoArtwork();

  return (
    <main>
      <header className="masthead">
        <p>Antre Art Voice</p>
        <small>Local demo · Synthetic data</small>
      </header>

      <article className="artwork">
        <figure>
          <div
            className="print"
            role="img"
            aria-label="Abstract ochre and charcoal bands with an open circle on paper"
          />
          <figcaption>{artwork.medium}</figcaption>
        </figure>

        <div className="details">
          <h1>{artwork.title}</h1>
          <p className="artist">{artwork.artistDisplayName}</p>
          <p>{artwork.description}</p>
          <section aria-labelledby="contribution">
            <h2 id="contribution">Fictional artist contribution</h2>
            <p>{demoContribution}</p>
          </section>
          <section aria-labelledby="interpretation">
            <h2 id="interpretation">Simulated ACIE interpretation</h2>
            <p>{interpretation.text}</p>
          </section>
        </div>
      </article>
    </main>
  );
}
