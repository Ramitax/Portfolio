import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/**
 * About: markdown-driven copy, skills list, photo with hover effect
 * (port of about.js). Image uses the optimized sharp variants.
 */
@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  template: `
    <section id="about" appReveal>
      <h2 class="numbered-heading">About Me</h2>

      <div class="inner">
        <div class="text">
          <div>
            <p>
              Hello! My name is Brittany and I enjoy creating things that live on the internet. My
              interest in web development started back in 2012 when I decided to try editing custom
              Tumblr themes — turns out hacking together a custom reblog button taught me a lot about
              HTML &amp; CSS!
            </p>
            <p>
              Fast-forward to today, and I've had the privilege of working at
              <a href="https://us.mullenlowe.com/">an advertising agency</a>,
              <a href="https://starry.com/">a start-up</a>,
              <a href="https://www.apple.com/">a huge corporation</a>, and
              <a href="https://scout.camd.northeastern.edu/">a student-led design studio</a>. My main
              focus these days is building accessible, inclusive products and digital experiences at
              <a href="https://upstatement.com/">Upstatement</a> for a variety of clients.
            </p>
            <p>
              I also recently <a href="https://www.newline.co/courses/build-a-spotify-connected-app">launched a course</a>
              that covers everything you need to build a web app with the Spotify API using Node &amp; React.
            </p>
            <p>Here are a few technologies I've been working with recently:</p>
          </div>

          <ul class="skills-list">
            @for (skill of skills; track skill) {
              <li>{{ skill }}</li>
            }
          </ul>
        </div>

        <div class="pic">
          <div class="wrapper">
            <a href="#" class="img" tabindex="-1" aria-hidden="true"></a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    @use 'styles/mixins' as *;

    section {
      max-width: 900px;
    }

    .inner {
      display: grid;
      grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
      gap: 50px;

      @media (max-width: 768px) {
        display: block;
      }
    }

    .text {
      div {
        p {
          margin: 0 0 20px;
        }
      }
    }

    .skills-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(140px, 200px));
      gap: 0 10px;
      padding: 0;
      margin: 20px 0 0;
      overflow: hidden;
      list-style: none;

      li {
        position: relative;
        margin-bottom: 10px;
        padding-left: 20px;
        font-family: var(--font-mono);
        font-size: var(--fz-xs);

        &::before {
          content: '▹';
          position: absolute;
          left: 0;
          color: var(--green);
          font-size: var(--fz-sm);
          line-height: 12px;
        }
      }
    }

    .pic {
      position: relative;
      max-width: 300px;

      @media (max-width: 768px) {
        margin: 50px auto 0;
        width: 70%;
      }

      .wrapper {
        @include box-shadow;
        display: block;
        position: relative;
        width: 100%;
        border-radius: var(--border-radius);
        background-color: var(--green);

        &:hover,
        &:focus {
          outline: 0;
          transform: translate(-4px, -4px);

          &::after {
            transform: translate(8px, 8px);
          }

          .img {
            filter: none;
            mix-blend-mode: normal;
          }
        }

        &::before,
        &::after {
          content: '';
          display: block;
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: var(--border-radius);
          transition: var(--transition);
        }

        &::before {
          top: 0;
          left: 0;
          background-color: var(--navy);
          mix-blend-mode: screen;
        }

        &::after {
          border: 2px solid var(--green);
          top: 14px;
          left: 14px;
          z-index: -1;
        }
      }
    }

    .img {
      position: relative;
      background-image: url('/images/me-full.webp');
      background-size: cover;
      background-position: center;
      display: block;
      width: 100%;
      aspect-ratio: 1 / 1;
      border-radius: var(--border-radius);
      mix-blend-mode: multiply;
      filter: grayscale(100%) contrast(1);
      transition: var(--transition);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class About {
  readonly skills = ['JavaScript (ES6+)', 'TypeScript', 'React', 'Eleventy', 'Node.js', 'WordPress'];
}
