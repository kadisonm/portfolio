import styles from './Test.module.css'

export default function Projects() {
  return (
    <main>
      <section>
        <h2>Headings</h2>
        <h1>Heading 1 — The quick brown fox</h1>
        <h2>Heading 2 — Jumps over the lazy dog</h2>
        <h3>Heading 3 — Pack my box with five dozen jugs</h3>
        <h4>Heading 4 — How vexingly quick daft zebras jump</h4>
        <h5>Heading 5 — Sphinx of black quartz</h5>
        <h6>Heading 6 — Judge my vow</h6>
      </section>

      <hr/>

      <section>
        <h2>Paragraphs and inline text</h2>
        <p>This is a paragraph of body text used to test the default typography. It is deliberately long so you can check line length, line height and how comfortable the text is to read across several lines. Good body text should be easy to scan on both desktop and mobile, with enough space between lines that the eye can find the start of the next one without effort.</p>

        <p>
          A <a href="#">normal link</a>, an <a href="https://example.com">external link</a>,
          <strong>strong text</strong>, <em>emphasised text</em>, <b>bold</b>, <i>italic</i>,
          <u>underlined</u>, <s>struck through</s>, <mark>highlighted</mark>, <small>small print</small>,
          <abbr title="HyperText Markup Language">HTML</abbr>, H<sub>2</sub>O, x<sup>2</sup>,
          <del>deleted</del> <ins>inserted</ins>, <q>an inline quote</q>, <cite>a cited title</cite>,
          <dfn>a definition</dfn>, <time dateTime="2026-01-01">1 January 2026</time>.
        </p>

        <p>
          Inline <code>const total = sum(values)</code>, press <kbd>Ctrl</kbd> + <kbd>K</kbd>,
          sample output <samp>Build succeeded</samp>, variable <var>n</var>.
        </p>

        <p>Confusable characters: Il1 O0 rn m — {}[]() &lt;&gt; =&gt; !== ...</p>
        <p lang="ja">日本語のテキスト：これはテスト用の文章です。</p>
        <p>Accented text: café, naïve, perché, über, São Paulo — symbols: © ® ™ → ← ✓ ● ◆ … “quotes” ‘single’</p>
      </section>

      <hr/>

      <section>
        <h2>Quotes, code, address</h2>
        <blockquote>
          <p>A blockquote for testing longer quoted passages and how they sit against the surrounding text.</p>
          <footer>— <cite>Source Title</cite></footer>
        </blockquote>
        <address>name@example.com<br/>City, Country</address>
      </section>

      <hr/>

      <section>
        <h2>Lists</h2>
        <ul>
          <li>Unordered item</li>
          <li>Item with a <a href="#">link</a>
            <ul>
              <li>Nested item</li>
              <li>Another nested item</li>
            </ul>
          </li>
          <li>A longer item that wraps onto a second line so you can check the indent and line height of wrapped list text.</li>
        </ul>
        <ol>
          <li>First step</li>
          <li>Second step
            <ol>
              <li>Nested step</li>
            </ol>
          </li>
          <li>Third step</li>
        </ol>
        <dl>
          <dt>Term</dt>
          <dd>Description of the first term</dd>
          <dt>Another term</dt>
          <dd>Description of the second term</dd>
        </dl>
      </section>

      <hr/>

      <section>
        <h2>Images and figures</h2>
        <figure>
          <img src="https://placehold.co/800x450/png" alt="Placeholder image" width="800" height="450"/>
          <figcaption>A figure caption under an image.</figcaption>
        </figure>
        <p>Inline SVG icon: <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="currentColor"/></svg> next to text.</p>
      </section>

      <hr/>

      <section>
        <h2>Table</h2>
        <table>
          <caption>Table caption</caption>
          <thead>
            <tr><th scope="col">Name</th><th scope="col">Category</th><th scope="col">Status</th></tr>
          </thead>
          <tbody>
            <tr><td>Item one</td><td>Category A</td><td>Active</td></tr>
            <tr><td>Item two</td><td>Category B</td><td>Complete</td></tr>
            <tr><td>Item three</td><td>Category C</td><td>Complete</td></tr>
          </tbody>
          <tfoot>
            <tr><td colSpan={3}>3 items</td></tr>
          </tfoot>
        </table>
      </section>

      <hr/>

      <section>
        <h2>Buttons</h2>
        <p>
          <button type="button">Button</button>
          <button type="submit">Submit</button>
          <button type="reset">Reset</button>
          <button type="button" disabled>Disabled</button>
        </p>
      </section>
    </main>
  )
}